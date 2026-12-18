"""Search the web, read the top pages, and build a cited context block for any LLM."""
import os
import sys

from tinyfish import TinyFish

os.environ.setdefault("TF_CLIENT_NAME", "cookbook-search-recipes")

question = " ".join(sys.argv[1:]) or "What changed in the EU AI Act timeline this year?"
tf = TinyFish()  # reads TINYFISH_API_KEY

hits = tf.search.query(question, purpose="Answer the question with cited sources").results[:3]
if not hits:
    sys.exit("No search results.")
pages = tf.fetch.get_contents(urls=[h.url for h in hits])

sources = []
for i, page in enumerate(pages.results, start=1):
    text = (page.text or "")[:4000]
    sources.append(f"[{i}] {page.title or page.url}\n{page.url}\n\n{text}")
for err in pages.errors:
    print(f"skipped {err.url}: {err.error}", file=sys.stderr)

prompt = (
    f"Answer the question using only the sources below. Cite them as [1], [2], [3].\n\n"
    f"Question: {question}\n\n" + "\n\n---\n\n".join(sources)
)
print(prompt)
