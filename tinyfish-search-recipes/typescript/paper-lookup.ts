// Find recent research papers on a topic, with authors, venue and citation counts.
import { TinyFish } from "@tiny-fish/sdk";

process.env.TF_CLIENT_NAME ??= "cookbook-search-recipes";

const topic = process.argv.slice(2).join(" ") || "retrieval augmented generation evaluation";
const tf = new TinyFish();

// research_paper takes year bounds, not recency or date filters.
const { results } = await tf.search.query({ query: topic, domain_type: "research_paper", pub_year_min: 2024 });

for (const r of results) {
  console.log(`${r.year ?? "?"}  ${r.title}`);
  console.log(`      ${(r.authors ?? []).slice(0, 3).join(", ")} · ${r.venue ?? "venue n/a"} · cited by ${r.cited_by_count ?? "n/a"}`);
  console.log(`      ${r.pdf_url ?? r.url}`);
}
