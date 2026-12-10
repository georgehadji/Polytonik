#!/usr/bin/env bash
# Upload dist/ to the cPanel host over SSH. Usage: npm run deploy:cpanel
# DEPLOY_HOST: user@host (required). DEPLOY_DIR: web root, default public_html.
set -euo pipefail
: "${DEPLOY_HOST:?set DEPLOY_HOST, e.g. user@polytonik.co}"
DIR="${DEPLOY_DIR:-public_html}"
test -f dist/index.html || { echo "dist/ is missing; run the build first" >&2; exit 1; }

# Stage the upload first, so the live folder is only emptied once the new files are on the server.
# cPanel's .well-known (AutoSSL) and cgi-bin are kept.
tar -C dist -czf - . | ssh "$DEPLOY_HOST" "set -e
  rm -rf ~/.deploy-stage && mkdir -p ~/.deploy-stage && tar -xzf - -C ~/.deploy-stage
  find ~/$DIR -mindepth 1 -maxdepth 1 ! -name .well-known ! -name cgi-bin -exec rm -rf {} +
  cp -a ~/.deploy-stage/. ~/$DIR/ && rm -rf ~/.deploy-stage
  find ~/$DIR -mindepth 1 -type d -exec chmod 755 {} + && find ~/$DIR -type f -exec chmod 644 {} +"
echo "Deployed to $DEPLOY_HOST:$DIR"
