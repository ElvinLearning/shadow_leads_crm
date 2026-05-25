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

mkdir -p "$LOG_DIR"

stamp() {
  date '+%Y-%m-%d %H:%M:%S'
}

log() {
  echo "[$(stamp)] $*" >> "$LOG"
}

if [ -z "${PM2:-}" ] || [ -z "${NPM:-}" ]; then
  log "missing pm2 or npm on PATH=$PATH"
  exit 1
fi

cd "$APP_DIR"

# If all critical routes respond, leave it alone. The public homepage alone is
# not enough: Kace's private command center is what needs to be demo-safe too.
ok=1
for url in "${HEALTH_URLS[@]}"; do
  if ! curl -fsS --max-time 5 "$url" >/dev/null 2>&1; then
    ok=0
    log "health check failed for $url"
  fi
done

if [ "$ok" -eq 1 ]; then
  exit 0
fi

STATUS="$($PM2 jlist 2>/dev/null | /usr/local/bin/node -e '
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
