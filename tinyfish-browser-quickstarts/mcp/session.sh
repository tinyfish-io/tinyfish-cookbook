#!/usr/bin/env bash
# Create a TinyFish browser session and print its CDP URL.
#
#   export TINYFISH_API_KEY=...
#   CDP_URL=$(./session.sh)
#
# End the session when you are done:
#   curl -X DELETE "https://api.browser.tinyfish.ai/<session_id>" -H "X-API-Key: $TINYFISH_API_KEY"
set -euo pipefail
: "${TINYFISH_API_KEY:?set TINYFISH_API_KEY first}"

# --fail-with-body: on a bad key or an empty wallet, print the API's error and exit non-zero
# instead of handing an empty CDP URL to the MCP server.
resp=$(curl -sS --fail-with-body --max-time 90 -X POST "https://api.browser.tinyfish.ai" \
  -H "X-API-Key: $TINYFISH_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"timeout_seconds": 3600}') || { echo "Creating a TinyFish session failed: $resp" >&2; exit 1; }

echo "session: $(echo "$resp" | jq -r .session_id)" >&2
echo "$resp" | jq -er .cdp_url
