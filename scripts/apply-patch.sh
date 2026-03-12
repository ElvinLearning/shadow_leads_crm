#!/usr/bin/env bash
set -euo pipefail

if [ $# -lt 1 ]; then
echo "Usage: scripts/apply-patch.sh <patch-file>"
exit 1
fi

PATCH_FILE="$1"

echo "==> Checking git status..."
git status --short

echo "==> Applying patch: $PATCH_FILE"
git apply --reject --whitespace=fix "$PATCH_FILE"

echo "==> Running install (if needed)..."
npm install

echo "==> Prisma generate/migrate (best effort)..."
npx prisma generate || true
npx prisma migrate dev --name auto_patch || true

echo "==> Lint/typecheck (best effort)..."
npm run lint || true

echo "==> Done. Review changes:"
git status --short
