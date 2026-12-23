"""Find recent research papers on a topic, with authors, venue and citation counts."""
import os
import sys

from tinyfish import TinyFish

os.environ.setdefault("TF_CLIENT_NAME", "cookbook-search-recipes")

topic = " ".join(sys.argv[1:]) or "retrieval augmented generation evaluation"
tf = TinyFish()

# research_paper takes year bounds, not recency or date filters.
res = tf.search.query(topic, domain_type="research_paper", pub_year_min=2024)

for r in res.results:
    authors = ", ".join((r.authors or [])[:3])
    print(f"{r.year or '?'}  {r.title}")
    print(f"      {authors} · {r.venue or 'venue n/a'} · cited by {'n/a' if r.cited_by_count is None else r.cited_by_count}")
    print(f"      {r.pdf_url or r.url}")
