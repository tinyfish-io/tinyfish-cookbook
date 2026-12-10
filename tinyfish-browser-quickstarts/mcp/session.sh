#!/usr/bin/env bash
# Create a TinyFish browser session and print its CDP URL.
#
#   export TINYFISH_API_KEY=...
#   CDP_URL=$(./session.sh)
#
# End the session when you are done:
#   curl -X DELETE "https://api.browser.tinyfish.ai/<session_id>" -H "X-API-Key: $TINYFISH_API_KEY"
set -euo pipefail

resp=$(curl -fsS -X POST "https://api.browser.tinyfish.ai" \
  -H "X-API-Key: $TINYFISH_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"timeout_seconds": 3600}')

echo "session: $(echo "$resp" | jq -r .session_id)" >&2
echo "$resp" | jq -r .cdp_url
