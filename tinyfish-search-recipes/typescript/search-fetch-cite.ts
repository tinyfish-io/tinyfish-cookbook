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

const sources = pages.results.map((page, i) => {
  const text = typeof page.text === "string" ? page.text.slice(0, 4000) : "";
  return `[${i + 1}] ${page.title ?? page.url}\n${page.url}\n\n${text}`;
});
for (const err of pages.errors) console.error(`skipped ${err.url}: ${err.error}`);

console.log(
  `Answer the question using only the sources below. Cite them as [1], [2], [3].\n\n` +
    `Question: ${question}\n\n` +
    sources.join("\n\n---\n\n"),
);
