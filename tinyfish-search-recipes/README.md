# TinyFish Search recipes

Three small agent patterns built on TinySearch (web, news and research-paper search) and TinyFetch (page text), each in Python and TypeScript:

| Recipe | What it does | Python | TypeScript |
|---|---|---|---|
| Search, read, cite | Searches a question, fetches the top 3 pages, prints a prompt with numbered sources for any LLM | [`search_fetch_cite.py`](python/search_fetch_cite.py) | [`search-fetch-cite.ts`](typescript/search-fetch-cite.ts) |
| News monitor | Prints news on a topic from the last 24 hours that it has not shown before | [`news_monitor.py`](python/news_monitor.py) | [`news-monitor.ts`](typescript/news-monitor.ts) |
| Paper lookup | Finds research papers since 2024 with authors, venue, year, citation count and PDF link | [`paper_lookup.py`](python/paper_lookup.py) | [`paper-lookup.ts`](typescript/paper-lookup.ts) |

**Live link:** none. These are scripts you run locally.

## Demo

```text
$ python python/paper_lookup.py "agentic retrieval"
<year>  <paper title>
      <first three authors> · <venue> · cited by <n>
      <pdf or paper url>
```

## The pattern

```python
from tinyfish import TinyFish

tf = TinyFish()  # reads TINYFISH_API_KEY
hits = tf.search.query("EU AI Act guidance", domain_type="news", recency_minutes=10080).results[:3]
pages = tf.fetch.get_contents(urls=[h.url for h in hits])
for p in pages.results:
    print(p.url, (p.text or "")[:300])
```

- Search returns ranked results (`title`, `snippet`, `url`, and `date` where known). News results add `publisher`; research papers add `authors`, `venue`, `year`, `cited_by_count` and `pdf_url`.
- Read the page with TinyFetch before quoting it. A snippet is not the page.
- Filters: `recency_minutes` or `after_date` / `before_date`, `include_domains` / `exclude_domains` (one comma-separated string), `location`, `language`. `research_paper` takes `pub_year_min` / `pub_year_max` instead of date filters.
- Each script sets `TF_CLIENT_NAME` so its calls are tagged; set your own app name instead.

## How to run

Get an API key at https://agent.tinyfish.ai/api-keys and export it. Never put it in code.

```bash
export TINYFISH_API_KEY=...
```

Python 3.11+:

```bash
cd python
pip install -r requirements.txt
python search_fetch_cite.py "How do I tune pgvector HNSW indexes?"
python news_monitor.py "AI agent regulation"
python paper_lookup.py "retrieval augmented generation evaluation"
```

Node 20+:

```bash
cd typescript
npm install
npm run cite -- "How do I tune pgvector HNSW indexes?"
npm run news -- "AI agent regulation"
npm run papers -- "retrieval augmented generation evaluation"
```

The news monitor keeps the URLs it has shown in `.seen_news.json` in the current folder. Run it on a schedule from the same folder (cron, for example) to get only new stories.

## Architecture

```text
question ──► TinySearch (ranked results, filters) ──► pick top N URLs
                                                        │
                                                        ▼
            prompt with [1] [2] [3] sources ◄── TinyFetch (page text)
                       │
                       ▼
                  any LLM
```

Docs: [Search](https://docs.tinyfish.ai/tinysearch/api/search.md) · [Fetch](https://docs.tinyfish.ai/tinyfetch/api/fetch.md) · [MCP server](https://docs.tinyfish.ai/mcp-integration/index.md)
