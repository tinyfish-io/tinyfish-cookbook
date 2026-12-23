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

for err in pages.errors:
    print(f"skipped {err.url}: {err.error}", file=sys.stderr)
sources = []
for page in pages.results:
    if not page.text:
        print(f"skipped {page.url}: no text", file=sys.stderr)
        continue
    sources.append(f"[{len(sources) + 1}] {page.title or page.url}\n{page.url}\n\n{page.text[:4000]}")
if not sources:
    sys.exit("No pages could be read.")

prompt = (
    f"Answer the question using only the sources below. Cite them as [1], [2], [3].\n\n"
    f"Question: {question}\n\n" + "\n\n---\n\n".join(sources)
)
print(prompt)
