#!/usr/bin/env bash
# Run the same E2E flow used in GitHub Actions (Linux/macOS/WSL).
# From repo root: bash scripts/run-e2e-tests.sh

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

echo "==> Installing dependencies (npm ci)"
npm ci

echo "==> Installing Playwright Chromium"
npx playwright install --with-deps chromium

echo "==> Running Playwright tests"
npm test

echo "==> Done"
