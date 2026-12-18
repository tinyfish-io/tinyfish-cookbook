// Print news on a topic from the last day that you have not seen before.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { TinyFish } from "@tiny-fish/sdk";

process.env.TF_CLIENT_NAME ??= "cookbook-search-recipes";

const topic = process.argv.slice(2).join(" ") || "AI agent regulation";
const seenFile = ".seen_news.json";
const seen = new Set<string>(existsSync(seenFile) ? JSON.parse(readFileSync(seenFile, "utf8")) : []);

const tf = new TinyFish();
const { results } = await tf.search.query({ query: topic, domain_type: "news", recency_minutes: 1440 });

const MS: Record<string, number> = { minute: 6e4, hour: 36e5, day: 864e5, week: 6048e5 };

// Turn "4 hours ago" or an ISO timestamp into YYYY-MM-DD.
function day(raw?: string | null): string {
  if (!raw) return "";
  const m = raw.match(/^(\d+) (minute|hour|day|week)s? ago/);
  if (m) return new Date(Date.now() - Number(m[1]) * MS[m[2]]).toISOString().slice(0, 10);
  return /^\d{4}-\d{2}-\d{2}/.test(raw) ? raw.slice(0, 10) : raw;
}

// Newest first; publisher goes last so wide characters can't break alignment.
const fresh = results.filter((r) => !seen.has(r.url)).sort((a, b) => day(b.date).localeCompare(day(a.date)));
for (const r of fresh) console.log(`${day(r.date).padEnd(12)} ${r.title}\n${"".padEnd(13)}${r.publisher ?? r.site_name ?? ""} · ${r.url}`);
if (fresh.length === 0) console.log("No new stories.");

writeFileSync(seenFile, JSON.stringify([...new Set([...seen, ...results.map((r) => r.url)])].sort()));
