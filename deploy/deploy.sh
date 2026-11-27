#!/usr/bin/env bash
# Deploys an artifact from deploy/assemble.sh to mozia.zossia.com on the InMotion account
# (SSH alias `im-inmotion`), or rolls back to a release kept on the server.
#
#   deploy/deploy.sh <artifact.tar.gz>     upload, verify, unpack, then sync into the docroot
#   deploy/deploy.sh --rollback <release>  sync a kept release into the docroot again
#   deploy/deploy.sh --list                list kept releases and the current one
#
# Layout on the server (everything outside the docroot lives under ~/mozia-deploy):
#   ~/mozia-deploy/incoming/   uploaded artifacts and checksums
#   ~/mozia-deploy/releases/   unpacked releases (the 5 newest are kept)
#   ~/mozia-deploy/current     symlink to the release in the docroot; previous -> the one before
#   ~/mozia.zossia.com/        the docroot (cPanel subdomain mozia.zossia.com)
#
# Safety: the script refuses to touch the docroot unless cPanel reports it as the document
# root of mozia.zossia.com and of no other domain, and it holds either nothing but cPanel's
# .well-known/ and cgi-bin/ or a previous Mozia release. .well-known/, cgi-bin/ and a
# .maintenance flag in the docroot are never modified or deleted.
set -euo pipefail

HOST="${MZ_DEPLOY_HOST:-im-inmotion}"
die() { echo "deploy: $*" >&2; exit 1; }

remote() {
  # $1 = action, $2 = argument. The remote script is the same for every action.
  ssh -o BatchMode=yes "$HOST" bash -s -- "$1" "${2:-}" <<'REMOTE'
set -euo pipefail
umask 022
ACTION="$1"; ARG="${2:-}"
DOMAIN=mozia.zossia.com
DOCROOT="$HOME/mozia.zossia.com"
BASE="$HOME/mozia-deploy"
die() { echo "deploy (server): $*" >&2; exit 1; }

verify_docroot() {
  local data
  data=$(uapi --output=json DomainInfo domains_data)
  python3 - "$DOMAIN" "$DOCROOT" "$data" <<'PY'
import json, sys
domain, docroot, raw = sys.argv[1], sys.argv[2], sys.argv[3]
d = json.loads(raw)["result"]["data"]
entries = [d["main_domain"]] + d.get("addon_domains", []) + d.get("sub_domains", []) + d.get("parked_domains", [])
mine = [e for e in entries if e.get("domain") == domain]
if len(mine) != 1 or mine[0].get("documentroot") != docroot:
    sys.exit(f"cPanel does not report {docroot} as the document root of {domain}")
others = [e["domain"] for e in entries if e.get("domain") != domain and e.get("documentroot", "").rstrip("/") == docroot]
nested = [e["domain"] for e in entries if e.get("domain") != domain and e.get("documentroot", "").startswith(docroot + "/")]
if others or nested:
    sys.exit(f"{docroot} is shared with: {others + nested}")
PY
  [ -d "$DOCROOT" ] || die "$DOCROOT is missing"
  if [ -f "$DOCROOT/release.json" ]; then
    grep -q '"site": "mozia.zossia.com"' "$DOCROOT/release.json" || die "$DOCROOT/release.json is not a Mozia release"
  else
    local extra
    extra=$(cd "$DOCROOT" && ls -A | grep -vxE '\.well-known|cgi-bin|\.maintenance' || true)
    [ -z "$extra" ] || die "$DOCROOT holds files that are not a Mozia release: $(echo $extra)"
  fi
}

sync_release() {
  local rel="$BASE/releases/$1"
  [ -f "$rel/release.json" ] && [ -f "$rel/index.html" ] && [ -f "$rel/docs/index.html" ] || die "release $1 is incomplete"
  verify_docroot
  # -rlt: no owner, group or permission changes to the docroot itself (cPanel's 750
  # saadha7:nobody stays). --delay-updates swaps the changed files in at the end;
  # --delete removes files of the previous release, never the excluded paths.
  rsync -rlt --delete --delay-updates \
    --exclude='/.well-known/' --exclude='/cgi-bin/' --exclude='/.maintenance' \
    "$rel/" "$DOCROOT/"
  if [ -L "$BASE/current" ] && [ "$(readlink "$BASE/current")" != "releases/$1" ]; then
    ln -sfn "$(readlink "$BASE/current")" "$BASE/previous"
  fi
  ln -sfn "releases/$1" "$BASE/current"
  echo "live: $1"
  stat -c 'docroot: %A %U:%G %n' "$DOCROOT"
}

case "$ACTION" in
  check)
    verify_docroot
    echo "docroot ok: $DOCROOT"
    ;;
  install)
    id="$ARG"
    [[ "$id" =~ ^mozia-site-[0-9TZ]+-w[0-9a-f]{7}-d[0-9a-f]{7}-(prelaunch|launch)$ ]] || die "bad release id: $id"
    cd "$BASE/incoming"
    shasum -a 256 -c "$id.tar.gz.sha256" >/dev/null 2>&1 || sha256sum -c "$id.tar.gz.sha256" >/dev/null || die "checksum mismatch"
    [ ! -e "$BASE/releases/$id" ] || die "release $id already exists"
    mkdir -p "$BASE/releases/$id.partial"
    tar -xzf "$id.tar.gz" -C "$BASE/releases/$id.partial" --no-same-owner
    mv "$BASE/releases/$id.partial" "$BASE/releases/$id"
    sync_release "$id"
    # Keep the 5 newest releases, never the live or previous one.
    cd "$BASE/releases"
    keep="$(readlink "$BASE/current" | sed 's#releases/##') $( [ -L "$BASE/previous" ] && readlink "$BASE/previous" | sed 's#releases/##')"
    ls -1d mozia-site-* 2>/dev/null | sort -r | tail -n +6 | while read -r old; do
      case " $keep " in *" $old "*) continue ;; esac
      rm -rf -- "$BASE/releases/$old" "$BASE/incoming/$old.tar.gz" "$BASE/incoming/$old.tar.gz.sha256"
      echo "pruned: $old"
    done
    ;;
  rollback)
    [[ "$ARG" =~ ^mozia-site-[0-9TZ]+-w[0-9a-f]{7}-d[0-9a-f]{7}-(prelaunch|launch)$ ]] || die "bad release id: $ARG"
    sync_release "$ARG"
    ;;
  list)
    ls -1 "$BASE/releases" 2>/dev/null || true
    echo "current:  $(readlink "$BASE/current" 2>/dev/null || echo none)"
    echo "previous: $(readlink "$BASE/previous" 2>/dev/null || echo none)"
    ;;
  *) die "unknown action $ACTION" ;;
esac
REMOTE
}

case "${1:-}" in
  --list) remote list ;;
  --check) remote check ;;
  --rollback) [ -n "${2:-}" ] || die "--rollback needs a release id (see --list)"; remote rollback "$2" ;;
  ""|-*) sed -n '2,18p' "$0"; exit 2 ;;
  *)
    artifact="$1"
    [ -f "$artifact" ] && [ -f "$artifact.sha256" ] || die "need $artifact and $artifact.sha256"
    id=$(basename "$artifact" .tar.gz)
    (cd "$(dirname "$artifact")" && shasum -a 256 -c "$id.tar.gz.sha256" >/dev/null) || die "local checksum mismatch"
    remote check
    ssh -o BatchMode=yes "$HOST" 'mkdir -p "$HOME/mozia-deploy/incoming" "$HOME/mozia-deploy/releases" && chmod 700 "$HOME/mozia-deploy"'
    scp -q "$artifact" "$artifact.sha256" "$HOST:mozia-deploy/incoming/"
    remote install "$id"
    ;;
esac
