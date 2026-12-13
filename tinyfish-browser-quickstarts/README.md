# TinyFish Browser quickstarts

Connect the browser tools you already use to a TinyFish remote browser. Each example creates a TinyFish Browser session over the REST API, connects to the `cdp_url` it returns over the Chrome DevTools Protocol (CDP), does a small job on https://quotes.toscrape.com, and ends the session.

**Live link:** none. These are scripts you run locally.

| Folder | Tool | Tested with |
|---|---|---|
| [`playwright-python/`](playwright-python/main.py) | Playwright for Python | playwright 1.65 |
| [`playwright-node/`](playwright-node/main.mjs) | Playwright for Node.js | playwright-core 1.65 |
| [`puppeteer/`](puppeteer/main.mjs) | Puppeteer | puppeteer-core 26 |
| [`browser-use/`](browser-use/main.py) | browser-use agent | browser-use 1.0.12 |
| [`stagehand/`](stagehand/main.mjs) | Stagehand | @browserbasehq/stagehand 3.7.4 |
| [`mcp/`](mcp/) | Playwright MCP and Chrome DevTools MCP | @playwright/mcp 0.0.86, chrome-devtools-mcp 1.16.0 |

## Demo

```text
$ node playwright-node/main.mjs
session: tf-630eb48d-2407-435b-8fd5-706aa7c4fa0f
Albert Einstein: "The world as we have created it is a process of our thinking. ..."
J.K. Rowling: "It is our choices, Harry, that show what we truly are, ..."
Albert Einstein: "There are only two ways to live your life. ..."
```

## The pattern

```js
const API = "https://api.browser.tinyfish.ai";
const headers = { "X-API-Key": process.env.TINYFISH_API_KEY, "Content-Type": "application/json" };

// 1. Create a session. Stop on a bad key or an empty wallet instead of connecting to nothing.
const res = await fetch(API, { method: "POST", headers, body: JSON.stringify({ timeout_seconds: 300 }) });
if (!res.ok) throw new Error(`Creating a TinyFish session failed: HTTP ${res.status} ${await res.text()}`);
const session = await res.json();

// 2. Connect any CDP client to session.cdp_url.
const browser = await chromium.connectOverCDP(session.cdp_url);

// 3. End the session when you are done.
await fetch(`${API}/${session.session_id}`, { method: "DELETE", headers });
```

- `timeout_seconds` is how long the session may sit without CDP commands before it ends on its own, up to your plan's maximum.
- Anyone with the `cdp_url` can drive the session until it ends. Treat it like a token: don't log it or put it in client-side code.
- Every session starts with fresh cookies and storage. To run a task on a site you are signed in to, use TinyFish Agent with a saved profile (`use_profile: true`) instead of a raw browser session.
- Optional request fields: `url` (open this page first) and `proxy_config` (route the session through a proxy). See the [TinyFish Browser reference](https://docs.tinyfish.ai/tinybrowser/reference).

## How to run

Get an API key at https://agent.tinyfish.ai/api-keys, then, from the root of this repository:

```bash
cd tinyfish-browser-quickstarts
export TINYFISH_API_KEY=...

# Playwright (Python)
pip install playwright requests && python playwright-python/main.py

# Playwright (Node.js)
npm install playwright-core && node playwright-node/main.mjs

# Puppeteer
npm install puppeteer-core && node puppeteer/main.mjs

# browser-use (needs a model key)
pip install "browser-use>=1.0" requests && OPENAI_API_KEY=... python browser-use/main.py

# Stagehand (the extract step needs a model key)
npm install @browserbasehq/stagehand@3 zod@3 && node stagehand/main.mjs

# Playwright MCP or Chrome DevTools MCP
npm install @modelcontextprotocol/sdk && node mcp/test_client.mjs playwright
```

None of these download a local browser: the browser runs on TinyFish.

## MCP servers

Create a session (`session.sh` needs `curl` and `jq`), then start the MCP server with its CDP URL:

```bash
CDP_URL=$(./mcp/session.sh)
```

```json
{
  "mcpServers": {
    "playwright": {
      "command": "npx",
      "args": ["-y", "@playwright/mcp@0.0.86", "--cdp-endpoint", "<CDP_URL>"]
    },
    "chrome-devtools": {
      "command": "npx",
      "args": ["-y", "chrome-devtools-mcp@1.16.0", "--wsEndpoint", "<CDP_URL>"]
    }
  }
}
```

Chrome DevTools MCP does not list the tab a session starts with, so have the agent call `new_page` first. `mcp/test_client.mjs` runs both servers end to end.

## Known limits

- **Stagehand v4** looks up its browser extension over CDP (`Extensions.getExtensions`), which TinyFish sessions do not expose. Use the v3 line (`@browserbasehq/stagehand@3`) until that changes.
- **Selenium** attaches to a running Chrome through `debuggerAddress`, which expects CDP discovery at the root of a `host:port`. TinyFish serves it under a per-session path, so Selenium cannot attach to a session today.

## Architecture

```mermaid
sequenceDiagram
    participant App as Your script or agent
    participant API as api.browser.tinyfish.ai
    participant B as TinyFish remote Chrome
    App->>API: POST / (X-API-Key, timeout_seconds)
    API-->>App: session_id, cdp_url
    App->>B: CDP over WebSocket (Playwright, Puppeteer, browser-use, Stagehand, MCP)
    B-->>App: pages, snapshots, results
    App->>API: DELETE /{session_id}
```
