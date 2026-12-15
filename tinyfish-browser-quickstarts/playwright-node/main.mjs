// Drive a TinyFish remote browser with Playwright for Node.js.
//
//   npm install playwright-core
//   export TINYFISH_API_KEY=...
//   node main.mjs
import { chromium } from "playwright-core";

const API = "https://api.browser.tinyfish.ai";
const headers = { "X-API-Key": process.env.TINYFISH_API_KEY, "Content-Type": "application/json" };

// 1. Create a session. The response has the CDP WebSocket URL to connect to.
const res = await fetch(API, {
  method: "POST",
  headers,
  body: JSON.stringify({ timeout_seconds: 300 }),
  signal: AbortSignal.timeout(90_000),
});
if (!res.ok) throw new Error(`Creating a TinyFish session failed: HTTP ${res.status} ${await res.text()}`);
const session = await res.json();
console.log("session:", session.session_id);

try {
  // 2. Connect over CDP. playwright-core is enough: no local browser download.
  const browser = await chromium.connectOverCDP(session.cdp_url);
  const context = browser.contexts()[0];
  const page = context.pages()[0] ?? (await context.newPage());

  // 3. Use Playwright as usual.
  await page.goto("https://quotes.toscrape.com");
  const quotes = await page.$$eval(".quote", (els) =>
    els.slice(0, 3).map((e) => ({
      text: e.querySelector(".text").innerText,
      author: e.querySelector(".author").innerText,
    })),
  );
  for (const q of quotes) console.log(`${q.author}: ${q.text}`);
  await browser.close();
} finally {
  // 4. End the session (otherwise it ends after timeout_seconds without CDP commands).
  await fetch(`${API}/${session.session_id}`, { method: "DELETE", headers });
}
