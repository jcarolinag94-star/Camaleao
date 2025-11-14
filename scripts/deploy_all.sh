#!/bin/bash
# deploy_all.sh
# Deploy frontend to Vercel and backend to Render using CLI and environment variables.
# Required environment variables:
# - VERCEL_TOKEN, VERCEL_ORG_ID, VERCEL_PROJECT_ID (or rely on vercel login)
# - RENDER_API_KEY, RENDER_SERVICE_ID (or use git-connected deploy via Render dashboard)
# - GIT_REMOTE_URL (optional) - to push repository
# Usage:
#   export VERCEL_TOKEN=...
#   export RENDER_API_KEY=...
#   ./deploy_all.sh

set -euo pipefail

echo "Starting deployment script..."

if [ -z "${GIT_REMOTE_URL:-}" ]; then
  echo "GIT_REMOTE_URL not set. Skipping git push step."
else
  echo "Pushing code to remote $GIT_REMOTE_URL ..."
  git remote add origin "$GIT_REMOTE_URL" || true
  git add .
  git commit -m "Deploy: $(date -u +"%Y-%m-%dT%H:%M:%SZ")" || true
  git branch -M main || true
  git push -u origin main || true
fi

# Vercel deployment (frontend)
if [ -n "${VERCEL_TOKEN:-}" ]; then
  echo "Deploying frontend to Vercel..."
  if ! command -v vercel >/dev/null 2>&1; then
    echo "Vercel CLI not found. Installing temporarily..."
    npm i -g vercel
  fi
  cd frontend-static
  vercel --token "$VERCEL_TOKEN" --prod --confirm
  cd -
else
  echo "VERCEL_TOKEN not set. Skipping Vercel deploy."
fi

# Render deployment (backend) via API (if RENDER_SERVICE_ID provided)
if [ -n "${RENDER_API_KEY:-}" ] && [ -n "${RENDER_SERVICE_ID:-}" ]; then
  echo "Triggering Render deploy via API..."
  curl -s -X POST "https://api.render.com/v1/services/${RENDER_SERVICE_ID}/deploys" \
    -H "Authorization: Bearer ${RENDER_API_KEY}" \
    -H "Content-Type: application/json" \
    -d '{}'
else
  echo "RENDER_API_KEY or RENDER_SERVICE_ID not set. Skipping Render deploy."
fi

echo "Deployment script finished."
