// Check that Playwright MCP or Chrome DevTools MCP can drive a TinyFish session.
//
//   npm install @modelcontextprotocol/sdk
//   export TINYFISH_API_KEY=...
//   node test_client.mjs playwright      # or: node test_client.mjs devtools
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";

const API = "https://api.browser.tinyfish.ai";
const headers = { "X-API-Key": process.env.TINYFISH_API_KEY, "Content-Type": "application/json" };
const server = process.argv[2] ?? "playwright";
const URL = "https://quotes.toscrape.com/";
// The versions the README says were tested. npx downloads them on first run.
const PLAYWRIGHT_MCP = "@playwright/mcp@0.0.86";
const DEVTOOLS_MCP = "chrome-devtools-mcp@1.16.0";

const res = await fetch(API, {
  method: "POST",
  headers,
  body: JSON.stringify({ timeout_seconds: 300 }),
  signal: AbortSignal.timeout(90_000),
});
if (!res.ok) throw new Error(`Creating a TinyFish session failed: HTTP ${res.status} ${await res.text()}`);
const session = await res.json();
console.log("session:", session.session_id);

const args =
  server === "playwright"
    ? ["-y", PLAYWRIGHT_MCP, "--cdp-endpoint", session.cdp_url]
    : ["-y", DEVTOOLS_MCP, "--wsEndpoint", session.cdp_url];
const client = new Client({ name: "tinyfish-mcp-check", version: "0.1.0" });

try {
  await client.connect(new StdioClientTransport({ command: "npx", args, stderr: "ignore" }));
  let snapshot;
  if (server === "playwright") {
    await client.callTool({ name: "browser_navigate", arguments: { url: URL } });
    snapshot = await client.callTool({ name: "browser_snapshot", arguments: {} });
  } else {
    // Chrome DevTools MCP does not list the session's starting tab, so open a new one.
    // Its tools take the page id that new_page reports, e.g. "1: Quotes to Scrape (...) [selected]".
    const opened = await client.callTool({ name: "new_page", arguments: { url: URL } });
    const pages = opened.content.map((c) => c.text ?? "").join("");
    const pageId = Number(pages.match(/^(\d+):.*\[selected\]/m)?.[1] ?? 1);
    snapshot = await client.callTool({ name: "take_snapshot", arguments: { pageId } });
  }
  const text = snapshot.content.map((c) => c.text ?? "").join("");
  console.log(text.includes("Albert Einstein") ? "OK: snapshot shows the quotes page" : "snapshot:\n" + text);
} finally {
  await client.close().catch(() => {});
  await fetch(`${API}/${session.session_id}`, { method: "DELETE", headers });
}
