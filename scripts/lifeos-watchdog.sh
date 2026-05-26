#!/bin/zsh
set -euo pipefail

# Life OS uptime watchdog.
# Runs safely from launchd's stripped-down environment and keeps the production
# PM2 process online without spawning duplicate `next start` servers.

export PATH="/usr/local/bin:/opt/homebrew/bin:/usr/bin:/bin:/usr/sbin:/sbin"
export HOME="/Users/cozykace"
export PM2_HOME="$HOME/.pm2"

APP_NAME="life-os"
APP_DIR="$HOME/Desktop/life-os"
BASE_URL="http://127.0.0.1:3000"
HEALTH_URLS=(
  "$BASE_URL/"
  "$BASE_URL/command-center"
)
LOG_DIR="$HOME/.openclaw/logs"
LOG="$LOG_DIR/lifeos-watchdog.log"
PM2="$(command -v pm2)"
NPM="$(command -v npm)"
NODE="$(command -v node)"
PYTHON="$(command -v python3)"

mkdir -p "$LOG_DIR"

stamp() {
  date '+%Y-%m-%d %H:%M:%S'
}

log() {
  echo "[$(stamp)] $*" >> "$LOG"
}

if [ -z "${PM2:-}" ] || [ -z "${NPM:-}" ] || [ -z "${NODE:-}" ] || [ -z "${PYTHON:-}" ]; then
  log "missing pm2, npm, node, or python3 on PATH=$PATH"
  exit 1
fi

cd "$APP_DIR"

# If all critical routes respond and their CSS chunks are reachable, leave it
# alone. A stale Next.js process can return 200 HTML that points at deleted
# .next/static CSS chunks, which makes the app render as default unstyled HTML.
ok=1
for url in "${HEALTH_URLS[@]}"; do
  html="$(curl -fsS --max-time 5 "$url" 2>/dev/null)" || {
    ok=0
    log "health check failed for $url"
    continue
  }

  css_links="$(printf '%s' "$html" | "$PYTHON" -c 'import re, sys; html = sys.stdin.read(); links = re.findall(r"<link[^>]+rel=\"stylesheet\"[^>]+href=\"([^\"]+\\.css)\"", html, re.I); print("\n".join(dict.fromkeys(links)))')"

  if [ -z "$css_links" ]; then
    ok=0
    log "no stylesheet link found for $url"
    continue
  fi

  while IFS= read -r css_href; do
    [ -z "$css_href" ] && continue
    case "$css_href" in
      http://*|https://*) css_url="$css_href" ;;
      /*) css_url="$BASE_URL$css_href" ;;
      *) css_url="${url%/}/$css_href" ;;
    esac
    if ! curl -fsS --max-time 5 "$css_url" >/dev/null 2>&1; then
      ok=0
      log "stylesheet check failed for $css_url from $url"
    fi
  done <<< "$css_links"
done

if [ "$ok" -eq 1 ]; then
  exit 0
fi

STATUS="$($PM2 jlist 2>/dev/null | "$NODE" -e '
const fs = require("fs");
let data = "";
process.stdin.on("data", d => data += d);
process.stdin.on("end", () => {
  try {
    const apps = JSON.parse(data || "[]");
    const app = apps.find(a => a.name === "life-os");
    process.stdout.write(app?.pm2_env?.status || "missing");
  } catch {
    process.stdout.write("unknown");
  }
});
')"

log "health failed; pm2 status=$STATUS"

# Avoid rebuilding every 30 seconds. Build only when no production build exists.
if [ ! -d "$APP_DIR/.next" ] || [ ! -f "$APP_DIR/.next/BUILD_ID" ]; then
  log "missing .next build; running npm run build"
  "$NPM" run build >> "$LOG" 2>&1 || {
    log "build failed"
    exit 1
  }
fi

if [ "$STATUS" = "missing" ] || [ "$STATUS" = "unknown" ]; then
  log "starting $APP_NAME with pm2"
  "$PM2" startOrRestart ecosystem.config.cjs --env production >> "$LOG" 2>&1
elif [ "$STATUS" != "online" ]; then
  log "restarting non-online $APP_NAME"
  "$PM2" restart "$APP_NAME" --update-env >> "$LOG" 2>&1 || "$PM2" startOrRestart ecosystem.config.cjs --env production >> "$LOG" 2>&1
else
  log "process online but health failed; restarting $APP_NAME"
  "$PM2" restart "$APP_NAME" --update-env >> "$LOG" 2>&1
fi

# Give Next.js time to bind, then verify.
for _ in {1..20}; do
  ok=1
  for url in "${HEALTH_URLS[@]}"; do
    if ! curl -fsS --max-time 3 "$url" >/dev/null 2>&1; then
      ok=0
    fi
  done

  if [ "$ok" -eq 1 ]; then
    "$PM2" save --force >> "$LOG" 2>&1 || true
    log "recovered"
    exit 0
  fi
  sleep 1
done

log "recovery attempted but health still failing"
exit 1
