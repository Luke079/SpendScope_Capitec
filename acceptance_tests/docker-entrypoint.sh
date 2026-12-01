#!/bin/sh
set -e

# Keep Chrome from the image; only refresh JS deps if the volume is empty/stale.
PUPPETEER_SKIP_DOWNLOAD=true npm install

base_url="${BASE_URL:-http://spendscope-ui:5173}"
echo "Waiting for ${base_url}..."
i=0
until node -e "fetch(process.env.BASE_URL || 'http://spendscope-ui:5173').then((r) => process.exit(r.ok ? 0 : 1)).catch(() => process.exit(1))"; do
  i=$((i + 1))
  if [ "$i" -gt 45 ]; then
    echo "App did not become ready at ${base_url}"
    exit 1
  fi
  sleep 2
done

exec "$@"
