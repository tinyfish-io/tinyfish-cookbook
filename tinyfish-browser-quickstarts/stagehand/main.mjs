// Drive a TinyFish remote browser with Stagehand v3.
//
//   npm install @browserbasehq/stagehand@3 zod@3
//   export TINYFISH_API_KEY=...
//   export OPENAI_API_KEY=...   # only needed for the extract() step
//   node main.mjs
//
// Stagehand v4 runs through a browser extension it looks up over CDP; TinyFish
// sessions do not load it, so this example pins the v3 line, which drives the
// page over plain CDP.
import { Stagehand } from "@browserbasehq/stagehand";
import { z } from "zod";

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

// 2. Point Stagehand at the session instead of launching Chrome locally.
const stagehand = new Stagehand({
  env: "LOCAL",
  localBrowserLaunchOptions: { cdpUrl: session.cdp_url },
  model: "openai/gpt-5.6-luna",
  verbose: 0,
});

try {
  await stagehand.init();
  const page = stagehand.context.pages()[0];
  await page.goto("https://quotes.toscrape.com");
  console.log("title:", await page.title());

  // 3. Use Stagehand's AI methods as usual.
  if (process.env.OPENAI_API_KEY) {
    const { quotes } = await stagehand.extract(
      "the first three quotes on the page with their authors",
      z.object({ quotes: z.array(z.object({ text: z.string(), author: z.string() })) }),
    );
    for (const q of quotes) console.log(`${q.author}: ${q.text}`);
  }
} finally {
  await stagehand.close();
  // 4. End the session (otherwise it ends after timeout_seconds without CDP commands).
  await fetch(`${API}/${session.session_id}`, { method: "DELETE", headers });
}
