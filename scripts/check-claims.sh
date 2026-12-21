#!/usr/bin/env bash
# Fails when the site repeats a claim that contradicts the released Mozia Core 1.3.0 set
# (Core 1.3.0; @mozia/js 0.5.0, @mozia/react-native 0.4.0, Flutter 1.2.1, iOS/Android 1.2.0,
# mozia-cli 0.3.0) or invents a fact. These versions are published on their registries; the source
# repositories open at public launch. Current versions are governed by
# src/lib/release-manifest.ts and enforced by scripts/check-versions.mjs.
# Each rule is a pattern that must not appear in the site source or README.
#
# Usage: scripts/check-claims.sh [root]   (default: the repository root)
# Exit 0 = clean, 1 = at least one forbidden claim found.
set -euo pipefail

root="${1:-$(cd "$(dirname "$0")/.." && pwd)}"
cd "$root"

targets=(src README.md)
fail=0

check() {
  local label="$1" pattern="$2"
  local hits
  hits="$(grep -rnIE --exclude-dir=node_modules --exclude-dir=.next -e "$pattern" "${targets[@]}" 2>/dev/null || true)"
  if [[ -n "$hits" ]]; then
    echo "FORBIDDEN CLAIM: ${label}"
    echo "$hits" | sed 's/^/  /'
    fail=1
  fi
}

check 'invented GitHub star count'                  '1\.2k|githubStars'
check 'hosted free tier (no hosted service exists)'  '[Ff]ree cloud tier|cloud tier|requests/month'
check 'PostgreSQL 18 presented as required'          'PostgreSQL 18[^0-9]*(required|is required)'
check 'MIT licence (the project is Apache-2.0)'      'MIT [Ll]icen[cs]e|"MIT"'
check 'dead docs host (Pages not deployed)'          'mozia-platform\.github\.io'
check 'wrong Core repository (Mozia-Platform/mozia)' 'github\.com/Mozia-Platform/mozia([^-A-Za-z0-9_.]|\.git|$)'
check 'unresolvable Android coordinates'             'io\.mozia:android:'
check 'unresolvable SwiftPM version'                 'from: *"0\.1\.0"'
check 'CLI described as unpublished (mozia-cli is on npm)' 'command-line tool for Mozia\. Its distribution'
check 'provisional Android group (published as io.github.mozia-platform)' 'io\.mozia:mozia-android'
check 'records.* with a quoted collection name'      'records\.(create|query|get|update|patch|delete)\([^,]+, *['"'"'"`]'
check 'push or cloud functions sold as a feature'    'FCM|APNS|title: "Cloud Functions"|Push Notifications", description'
check 'superseded site or docs domain'               'mozia\.imokhles\.com|docs\.mozia\.'
check 'docs linked on GitHub instead of /docs/'      'github\.com/Mozia-Platform/mozia-docs/(blob|tree)/'
check 'invented ratings, reviews or user counts'     'aggregateRating|"Review"|ratingValue|reviewCount'
check 'promised support response time (help is best-effort)' 'within [0-9]+ (hours?|days?|business)|[0-9]+ ?h(ours?)? (response|SLA)'
check 'paid or priority support that does not exist' '(priority|premium) support (for|included|plan|tier|with)|paid support (tier|for sponsors)'
check 'sponsor names or counts before any sponsor exists' 'sponsorCount|our sponsors include|[0-9]+ sponsors'
check 'ambiguous "Mozia 1.x" (say Mozia Platform or Mozia Core)' 'Mozia 1\.[0-9]'

if [[ "$fail" -ne 0 ]]; then
  echo "check-claims: FAILED"
  exit 1
fi
echo "check-claims: OK (${#targets[@]} targets clean)"
