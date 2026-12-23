// Search the web, read the top pages, and build a cited context block for any LLM.
import { TinyFish } from "@tiny-fish/sdk";

process.env.TF_CLIENT_NAME ??= "cookbook-search-recipes";

const question = process.argv.slice(2).join(" ") || "What changed in the EU AI Act timeline this year?";
const tf = new TinyFish(); // reads TINYFISH_API_KEY

const { results } = await tf.search.query({ query: question, purpose: "Answer the question with cited sources" });
const hits = results.slice(0, 3);
if (hits.length === 0) {
  console.error("No search results.");
  process.exit(1);
}
const pages = await tf.fetch.getContents({ urls: hits.map((h) => h.url) });

for (const err of pages.errors) console.error(`skipped ${err.url}: ${err.error}`);
const sources: string[] = [];
for (const page of pages.results) {
  if (typeof page.text !== "string" || !page.text) {
    console.error(`skipped ${page.url}: no text`);
    continue;
  }
  sources.push(`[${sources.length + 1}] ${page.title ?? page.url}\n${page.url}\n\n${page.text.slice(0, 4000)}`);
}
if (sources.length === 0) {
  console.error("No pages could be read.");
  process.exit(1);
}

console.log(
  `Answer the question using only the sources below. Cite them as [1], [2], [3].\n\n` +
    `Question: ${question}\n\n` +
    sources.join("\n\n---\n\n"),
);
