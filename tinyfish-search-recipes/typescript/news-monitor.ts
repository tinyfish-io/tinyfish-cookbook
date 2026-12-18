// Print news on a topic from the last day that you have not seen before.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { TinyFish } from "@tiny-fish/sdk";

process.env.TF_CLIENT_NAME ??= "cookbook-search-recipes";

const topic = process.argv.slice(2).join(" ") || "AI agent regulation";
const seenFile = ".seen_news.json";
const seen = new Set<string>(existsSync(seenFile) ? JSON.parse(readFileSync(seenFile, "utf8")) : []);

const tf = new TinyFish();
const { results } = await tf.search.query({ query: topic, domain_type: "news", recency_minutes: 1440 });

const fresh = results.filter((r) => !seen.has(r.url));
for (const r of fresh) console.log(`${(r.date ?? "").padEnd(12)} ${(r.publisher ?? r.site_name ?? "").padEnd(24)} ${r.title}\n${"".padEnd(37)}${r.url}`);
if (fresh.length === 0) console.log("No new stories.");

writeFileSync(seenFile, JSON.stringify([...new Set([...seen, ...results.map((r) => r.url)])].sort()));
