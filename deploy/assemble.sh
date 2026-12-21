#!/usr/bin/env bash
# Builds one deployable artifact for https://mozia.zossia.com: this website at / and the
# documentation (a Mozia-Platform/mozia-docs checkout) at /docs/, plus the server rules,
# robots.txt and the measurement settings. Nothing is uploaded; see deploy/deploy.sh.
#
#   deploy/assemble.sh --docs ../mozia-docs --mode prelaunch [--out dist-deploy] [--allow-dirty]
#
# --mode prelaunch  every response carries "X-Robots-Tag: noindex, nofollow"; robots.txt
#                   allows crawling (so crawlers can see the noindex) but lists no sitemap.
# --mode launch     no noindex; robots.txt lists both sitemaps.
#
# Optional environment (public IDs, never secrets):
#   MZ_GTM_ID=GTM-XXXXXXX   Google Tag Manager container; empty = no analytics at all
#   MZ_ADS=1                also offer "advertising measurement" consent (needs MZ_GTM_ID)
#
# Google Search Console (HTML-file verification): commit the file Google issues to public/
# (public/google<token>.html). It is copied to the site root on every build, so a deploy
# never removes it; a check below verifies its name and content.
set -euo pipefail
umask 022
export COPYFILE_DISABLE=1 NEXT_TELEMETRY_DISABLED=1

SITE_URL="https://mozia.zossia.com"
WEB=$(cd "$(dirname "$0")/.." && pwd)
DOCS="" MODE="" OUT="$WEB/dist-deploy" ALLOW_DIRTY=0

while [ $# -gt 0 ]; do
  case "$1" in
    --docs) DOCS=$(cd "$2" && pwd); shift 2 ;;
    --mode) MODE="$2"; shift 2 ;;
    --out) OUT="$2"; shift 2 ;;
    --allow-dirty) ALLOW_DIRTY=1; shift ;;
    *) echo "unknown argument: $1" >&2; exit 2 ;;
  esac
done

die() { echo "assemble: $*" >&2; exit 1; }
[ -n "$DOCS" ] && [ -f "$DOCS/docs/.vitepress/config.ts" ] || die "--docs must point at a mozia-docs checkout"
case "$MODE" in prelaunch|launch) ;; *) die "--mode must be prelaunch or launch" ;; esac

MZ_GTM_ID="${MZ_GTM_ID:-}"
MZ_ADS="${MZ_ADS:-0}"
if [ -n "$MZ_GTM_ID" ] && ! [[ "$MZ_GTM_ID" =~ ^GTM-[A-Z0-9]{4,12}$ ]]; then die "MZ_GTM_ID must look like GTM-XXXXXXX"; fi
case "$MZ_ADS" in 0|1) ;; *) die "MZ_ADS must be 0 or 1" ;; esac
if [ "$MZ_ADS" = 1 ] && [ -z "$MZ_GTM_ID" ]; then die "MZ_ADS=1 needs MZ_GTM_ID"; fi

# Each artifact records the exact commits it was built from.
commit() { git -C "$1" rev-parse HEAD; }
dirty() { [ -n "$(git -C "$1" status --porcelain --untracked-files=no)" ]; }
for repo in "$WEB" "$DOCS"; do
  if dirty "$repo" && [ "$ALLOW_DIRTY" != 1 ]; then die "$repo has uncommitted changes (use --allow-dirty for a local test build)"; fi
done
WEB_SHA=$(commit "$WEB"); DOCS_SHA=$(commit "$DOCS")
DIRTY=false; { dirty "$WEB" || dirty "$DOCS"; } && DIRTY=true

echo "== website ${WEB_SHA:0:7}: next build (static export)"
(cd "$WEB" && NEXT_PUBLIC_MZ_GTM_ID="$MZ_GTM_ID" NEXT_PUBLIC_MZ_ADS="$MZ_ADS" npm run build >/dev/null)
echo "== docs ${DOCS_SHA:0:7}: vitepress build with DOCS_BASE=/docs/"
(cd "$DOCS" && DOCS_BASE=/docs/ npm run build >/dev/null)
echo "== docs: verify RENDERED version claims against release-manifest.json"
(cd "$DOCS" && node scripts/check-versions.mjs --only-html docs/.vitepress/dist >/dev/null) \
  || die "docs rendered version claims are stale (check-versions --html failed) — fix before deploy"

STAMP=$(date -u +%Y%m%dT%H%M%SZ)
ID="mozia-site-${STAMP}-w${WEB_SHA:0:7}-d${DOCS_SHA:0:7}-${MODE}"
mkdir -p "$OUT"
STAGE="$OUT/$ID"
[ ! -e "$STAGE" ] || die "$STAGE already exists"
mkdir "$STAGE"

cp -R "$WEB/out/." "$STAGE/"
rm -f "$STAGE/.gitkeep"
mkdir "$STAGE/docs"
cp -R "$DOCS/docs/.vitepress/dist/." "$STAGE/docs/"

# Measurement settings: the same values the website build received.
sed -i.bak -e "s/__MZ_GTM_ID__/${MZ_GTM_ID}/" -e "s/__MZ_ADS__/${MZ_ADS}/" "$STAGE/mz/measure.js"
rm "$STAGE/mz/measure.js.bak"

# Server rules and robots.txt for the chosen mode.
if [ "$MODE" = prelaunch ]; then
  indexing='  # Pre-launch: keep every page out of search results (assemble.sh --mode prelaunch).\n  Header always set X-Robots-Tag "noindex, nofollow"'
  printf 'User-agent: *\nAllow: /\n' > "$STAGE/robots.txt"
else
  indexing='  # Launch: pages may be indexed (assemble.sh --mode launch).'
  printf 'User-agent: *\nAllow: /\n\nSitemap: %s/sitemap.xml\nSitemap: %s/docs/sitemap.xml\n' "$SITE_URL" "$SITE_URL" > "$STAGE/robots.txt"
fi
awk -v repl="$indexing" '{ if ($0 == "# @@INDEXING@@") { gsub(/\\n/, "\n", repl); print repl } else print }' \
  "$WEB/deploy/htaccess/root.htaccess" > "$STAGE/.htaccess"
cp "$WEB/deploy/htaccess/docs.htaccess" "$STAGE/docs/.htaccess"

analytics=false; [ -n "$MZ_GTM_ID" ] && analytics=true
cat > "$STAGE/release.json" <<JSON
{
  "site": "mozia.zossia.com",
  "release": "$ID",
  "mode": "$MODE",
  "website_commit": "$WEB_SHA",
  "docs_commit": "$DOCS_SHA",
  "uncommitted_changes": $DIRTY,
  "analytics_configured": $analytics,
  "built_at": "$STAMP"
}
JSON

chmod -R u=rwX,go=rX "$STAGE"

echo "== checks"
fail=0
check() { if ! eval "$2" >/dev/null; then echo "FAIL: $1"; fail=1; else echo "ok:   $1"; fi; }

for f in index.html 404.html sitemap.xml robots.txt .htaccess mz/measure.js brand/mozia-social.png \
         examples/index.html pricing/index.html open-source/index.html roadmap/index.html community/index.html support/index.html sponsor/index.html privacy/index.html \
         maintenance/index.html docs/.htaccess docs/index.html docs/404.html docs/sitemap.xml \
         docs/guide/quick-start.html docs/sdks/index.html docs/sdks/android.html; do
  check "has $f" "test -s '$STAGE/$f'"
done

check "no repository, dependency, secret or source-map files" \
  "test -z \"\$(find '$STAGE' \\( -name .git -o -name node_modules -o -name '.env*' -o -name '*.pem' -o -name '*.key' -o -name 'id_*' -o -name '*.map' -o -name '.DS_Store' \\) -print)\""
check "no dotfiles except .htaccess" \
  "test -z \"\$(find '$STAGE' -name '.*' ! -name .htaccess -print)\""
check "no credential-like strings" \
  "! grep -rIlE 'BEGIN [A-Z ]*PRIVATE KEY|ghp_[A-Za-z0-9]{30,}|github_pat_|npm_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16}|xox[abp]-[0-9A-Za-z-]+|sk_live_' '$STAGE'"
check "measure.js has no unreplaced placeholder" "! grep -q '__MZ_' '$STAGE/mz/measure.js'"
check "docs pages reference only /docs/ and /mz/ on this origin" \
  "! grep -rhoE '(href|src)=\"/[^\"]*\"' '$STAGE/docs' --include='*.html' | grep -vE '\"/(docs|mz)/'"
check "docs sitemap URLs are under $SITE_URL/docs/" \
  "! grep -o '<loc>[^<]*</loc>' '$STAGE/docs/sitemap.xml' | grep -v '<loc>$SITE_URL/docs/'"
check "website sitemap URLs are under $SITE_URL/" \
  "! grep -o '<loc>[^<]*</loc>' '$STAGE/sitemap.xml' | grep -v '<loc>$SITE_URL/'"
if [ "$MODE" = prelaunch ]; then
  check "pre-launch noindex header is set" "grep -q 'X-Robots-Tag \"noindex, nofollow\"' '$STAGE/.htaccess'"
  check "robots.txt lists no sitemap" "! grep -qi sitemap '$STAGE/robots.txt'"
else
  check "no noindex header" "! grep -q 'X-Robots-Tag' '$STAGE/.htaccess'"
  check "robots.txt lists both sitemaps" "test \"\$(grep -c '^Sitemap:' '$STAGE/robots.txt')\" = 2"
fi

# Every same-origin link in the website's pages must resolve to a file in the artifact.
website_links_resolve() {
  python3 - "$STAGE" <<'PY'
import os, re, sys
root = sys.argv[1]
bad = []
pages = ["index.html", "404.html"] + [d + "/index.html" for d in ("examples", "pricing", "open-source", "sponsor", "privacy")]
for page in pages:
    html = open(os.path.join(root, page)).read()
    for href in set(re.findall(r'href="(/[^"#?]*)', html)):
        p = href.lstrip("/")
        candidates = [p, os.path.join(p, "index.html"), p.rstrip("/") + ".html"]
        if not any(os.path.isfile(os.path.join(root, c)) for c in candidates):
            bad.append(page + " -> " + href)
if bad:
    print("\n".join(bad), file=sys.stderr)
    sys.exit(1)
PY
}
check "website internal links resolve" website_links_resolve

# A Search Console verification file must reach the site root exactly as Google issued it.
search_console_files_valid() {
  local f n
  for f in "$STAGE"/google*.html; do
    [ -e "$f" ] || continue
    n=$(basename "$f")
    [[ "$n" =~ ^google[0-9a-f]{8,64}\.html$ ]] || { echo "$n: unexpected name" >&2; return 1; }
    [ "$(cat "$f")" = "google-site-verification: $n" ] || { echo "$n: unexpected content" >&2; return 1; }
  done
}
check "Search Console verification files are well-formed" search_console_files_valid

[ "$fail" = 0 ] || die "checks failed; nothing packaged (stage kept at $STAGE)"

tar -czf "$OUT/$ID.tar.gz" -C "$STAGE" .
(cd "$OUT" && shasum -a 256 "$ID.tar.gz" > "$ID.tar.gz.sha256")
echo
echo "artifact: $OUT/$ID.tar.gz"
echo "sha256:   $(cut -d' ' -f1 "$OUT/$ID.tar.gz.sha256")"
echo "files:    $(find "$STAGE" -type f | wc -l | tr -d ' '), $(du -sh "$STAGE" | cut -f1)"
