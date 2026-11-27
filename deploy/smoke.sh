#!/usr/bin/env bash
# Checks the live site over HTTP(S): routes, status codes, redirects, headers, the
# pre-launch noindex and the certificate. Read-only; safe to run from cron or a monitor.
#
#   deploy/smoke.sh [prelaunch|launch]     (default: prelaunch)
#   ssh im-inmotion 'MZ_SMOKE_RESOLVE=192.145.239.39 bash -s launch' < deploy/smoke.sh
#                                          (run on the server itself, e.g. if your IP is blocked)
#
# Exit 0 when every check passes. The host's firewall rejects curl's default user agent
# with 406, so requests identify as a monitoring client. Keep the request count low and
# never add probes for secrets (/.env, /.git/...): the firewall blocks IPs that send them.
set -uo pipefail

MODE="${1:-prelaunch}"
SITE="https://mozia.zossia.com"
UA="Mozilla/5.0 (compatible; MoziaSmoke/1.0; +https://mozia.zossia.com/)"
fail=0
RESOLVE=()
if [ -n "${MZ_SMOKE_RESOLVE:-}" ]; then
  for h in mozia.zossia.com www.mozia.zossia.com; do
    RESOLVE+=(--resolve "$h:443:$MZ_SMOKE_RESOLVE" --resolve "$h:80:$MZ_SMOKE_RESOLVE")
  done
fi

# The host's Nginx rate-limits each client (429 after a burst), so requests are paced.
pace() { sleep 0.4; }
req() { pace; curl -sS -A "$UA" --max-time 20 ${RESOLVE[@]+"${RESOLVE[@]}"} -o /dev/null "$@"; }
status() { req -w '%{http_code}' "$1"; }
header() { pace; curl -sS -A "$UA" --max-time 20 ${RESOLVE[@]+"${RESOLVE[@]}"} -o /dev/null -D - "$1" | tr -d '\r' | grep -i "^$2:" | head -1 | cut -d' ' -f2-; }
location() { req -w '%{http_code} %{redirect_url}' "$1"; }

expect() {
  local what="$1" got="$2" want="$3"
  if [ "$got" = "$want" ]; then echo "ok:   $what ($got)"; else echo "FAIL: $what: got '$got', want '$want'"; fail=1; fi
}

for path in / /examples/ /pricing/ /open-source/ /sponsor/ /privacy/ /sitemap.xml /robots.txt \
            /mz/measure.js /brand/mozia-social.png /release.json \
            /docs/ /docs/guide/quick-start /docs/guide/quick-start-cli /docs/sdks/ /docs/sdks/javascript \
            /docs/sdks/android /docs/api/records /docs/devtools/time-travel /docs/sitemap.xml; do
  expect "GET $path" "$(status "$SITE$path")" 200
done

for path in /no-such-page/ /docs/no-such-page /docs/guide/no-such-page; do
  expect "GET $path" "$(status "$SITE$path")" 404
done

# Dotfiles are never served. Only a harmless name is probed: requests for paths such as
# /.env or /.git/config trip the host's firewall (ModSecurity), which then blocks the
# requesting IP from every site on the server for a while.
expect "GET /.mz-smoke-dotfile is not served" "$(status "$SITE/.mz-smoke-dotfile")" 404

expect "http -> https" "$(location "http://mozia.zossia.com/pricing/")" "301 $SITE/pricing/"
expect "www -> apex" "$(location "https://www.mozia.zossia.com/")" "301 $SITE/"
expect "/pricing -> /pricing/" "$(location "$SITE/pricing")" "301 $SITE/pricing/"
expect "/docs -> /docs/" "$(location "$SITE/docs")" "301 $SITE/docs/"
expect "/docs/guide/quick-start.html -> clean URL" "$(location "$SITE/docs/guide/quick-start.html")" "301 $SITE/docs/guide/quick-start"
expect "/docs/sdks/android/ -> /docs/sdks/android" "$(location "$SITE/docs/sdks/android/")" "301 $SITE/docs/sdks/android"

expect "404 page is the site's" "$(pace; curl -sS -A "$UA" --max-time 20 ${RESOLVE[@]+"${RESOLVE[@]}"} "$SITE/no-such-page/" | grep -q 'This page doesn' && echo yes)" yes
expect "docs 404 page is the docs'" "$(pace; curl -sS -A "$UA" --max-time 20 ${RESOLVE[@]+"${RESOLVE[@]}"} "$SITE/docs/no-such-page" | grep -q '/docs/assets/' && echo yes)" yes
expect "/docs/sdks/ keeps its slash" "$(status "$SITE/docs/sdks/")" 200
expect "/docs/sdks -> /docs/sdks/" "$(location "$SITE/docs/sdks")" "301 $SITE/docs/sdks/"
expect "docs assets load" "$(status "$SITE$(pace; curl -sS -A "$UA" --max-time 20 ${RESOLVE[@]+"${RESOLVE[@]}"} "$SITE/docs/" | grep -oE '/docs/assets/app\.[A-Za-z0-9_-]+\.js' | head -1)")" 200
expect "directory listing is off" "$(status "$SITE/brand/")" 403

expect "nosniff header" "$(header "$SITE/" x-content-type-options)" nosniff
expect "referrer policy" "$(header "$SITE/docs/" referrer-policy)" strict-origin-when-cross-origin
expect "frame policy" "$(header "$SITE/" x-frame-options)" SAMEORIGIN
if [ "$MODE" = prelaunch ]; then
  expect "pre-launch noindex (site)" "$(header "$SITE/" x-robots-tag)" "noindex, nofollow"
  expect "pre-launch noindex (docs)" "$(header "$SITE/docs/guide/quick-start" x-robots-tag)" "noindex, nofollow"
  expect "robots.txt lists no sitemap" "$(pace; curl -sS -A "$UA" --max-time 20 ${RESOLVE[@]+"${RESOLVE[@]}"} "$SITE/robots.txt" | grep -ci sitemap)" 0
else
  expect "no noindex (site)" "$(header "$SITE/" x-robots-tag)" ""
  expect "no noindex (docs)" "$(header "$SITE/docs/guide/quick-start" x-robots-tag)" ""
  expect "robots.txt lists both sitemaps" "$(pace; curl -sS -A "$UA" --max-time 20 ${RESOLVE[@]+"${RESOLVE[@]}"} "$SITE/robots.txt" | grep -c '^Sitemap:')" 2
fi

expiry=$(echo | openssl s_client -connect "${MZ_SMOKE_RESOLVE:-mozia.zossia.com}:443" -servername mozia.zossia.com 2>/dev/null | openssl x509 -noout -enddate 2>/dev/null | cut -d= -f2)
if [ -n "$expiry" ]; then
  days=$(( ( $(date -j -f '%b %e %T %Y %Z' "$expiry" +%s 2>/dev/null || date -d "$expiry" +%s) - $(date +%s) ) / 86400 ))
  if [ "$days" -ge 14 ]; then echo "ok:   certificate valid for $days more days ($expiry)"; else echo "FAIL: certificate expires in $days days ($expiry)"; fail=1; fi
else
  echo "FAIL: could not read the certificate"; fail=1
fi

echo
[ "$fail" = 0 ] && echo "smoke: all checks passed" || echo "smoke: FAILED"
exit "$fail"
