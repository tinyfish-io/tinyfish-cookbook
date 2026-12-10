---
name: tinyfish-api
description: Use when writing code that calls the TinyFish API: TinySearch (web, news and research-paper search), TinyFetch (read up to 10 URLs as markdown, HTML or JSON) and TinyAgent (a web agent that works through a site from a goal and a URL). Covers choosing the API, SDK and REST calls, request and response fields, error handling and common mistakes.
---

# Build with the TinyFish API

## Product summary

TinyFish gives AI agents the web through three APIs under one key:

- **TinySearch** finds pages: ranked web, news and research-paper results as JSON.
- **TinyFetch** reads pages: up to 10 URLs per call, including pages that need JavaScript, as markdown, HTML or JSON.
- **TinyAgent** (the TinyFish Web Agent) acts on pages: give it a goal and a URL, it works the site in a real browser and returns the result.

SDKs: Python `tinyfish` (Python 3.11+) and TypeScript `@tiny-fish/sdk` (Node 18+). Both read `TINYFISH_API_KEY`. Docs index for agents: https://docs.tinyfish.ai/llms.txt. Append `.md` to any docs URL for markdown.

## When to use which

| Need | Use |
| --- | --- |
| Find pages, news or papers for a query | TinySearch |
| Read the content of URLs you already have | TinyFetch |
| Do something on a site: click, fill and submit a form, sign in, page through results, read data that only appears after interaction | TinyAgent |

Use TinyFetch instead of TinyAgent when reading is enough: it is faster (1 to 20 s against 15 to 60 s) and free within the daily allowance. A common pattern is TinySearch to find URLs, then TinyFetch to read them.

## Setup

```bash
pip install tinyfish          # Python
npm install @tiny-fish/sdk    # TypeScript
export TINYFISH_API_KEY=...   # create a key at https://agent.tinyfish.ai/api-keys
```

```python
from tinyfish import TinyFish
client = TinyFish()  # reads TINYFISH_API_KEY
```

```typescript
import { TinyFish } from "@tiny-fish/sdk";
const client = new TinyFish();
```

REST calls authenticate with the header `X-API-Key: $TINYFISH_API_KEY`. `Authorization: Bearer` is rejected by the REST APIs with 401. The unscoped npm package `tinyfish` is not the SDK.

## Quick reference

### TinySearch

`GET https://api.search.tinyfish.ai` · SDK `client.search.query(...)`

| Parameter | Notes |
| --- | --- |
| `query` | Required, up to 2000 characters |
| `domain_type` | `web` (default), `news`, `research_paper` |
| `recency_minutes` | 1 to 5256000. Not with `after_date` / `before_date` |
| `after_date`, `before_date` | `YYYY-MM-DD` |
| `pub_year_min`, `pub_year_max` | Only with `research_paper` |
| `location`, `language` | Country code (`US`, `GB`), language code (`en`, `fr`) |
| `include_domains`, `exclude_domains` | One comma-separated string: `"reuters.com,apnews.com"` |
| `page` | Starts at 0, up to 10 |

Response: `query`, `page`, `total_results`, `results[]`. Each result has `position`, `title`, `snippet`, `url`, `site_name`; news adds `date` and `publisher`; papers add `authors`, `venue`, `year`, `cited_by_count`, `pdf_url`.

```python
res = client.search.query(query="EU AI Act", domain_type="news", recency_minutes=1440)
for r in res.results:
    print(r.title, r.url)
```

### TinyFetch

`POST https://api.fetch.tinyfish.ai` · SDK `client.fetch.get_contents(urls=[...])` (TypeScript `getContents`)

| Parameter | Notes |
| --- | --- |
| `urls` | Required, 1 to 10, http or https |
| `format` | `markdown` (default), `html`, `json` |
| `links`, `image_links` | Booleans, add link lists to each result |
| `ttl` | Seconds of cache you accept; `0` prefers a live fetch (an entry the origin's Cache-Control still covers can be served) |
| `per_url_timeout_ms` | Up to 110000 |
| `include_selectors`, `exclude_selectors` | Arrays of 1 to 20 CSS selectors. REST only: the SDKs do not take them yet |

Response: `results[]` with `url` (as sent), `final_url`, `title`, `text`, and `errors[]` with `url` and `error` (a string code such as `page_not_found`, `timeout`, `bot_blocked`, `login_required`, `invalid_url`).

```python
res = client.fetch.get_contents(urls=["https://example.com", "https://example.org"])
pages = {r.url: r.text for r in res.results if r.text}
failed = [(e.url, e.error) for e in res.errors]
```

### TinyAgent

Base `https://agent.tinyfish.ai`

| Endpoint | Use | SDK |
| --- | --- | --- |
| `POST /v1/automation/run` | Waits and returns the finished run. Cannot be cancelled | `client.agent.run(...)` |
| `POST /v1/automation/run-async` | Returns `run_id`; poll `GET /v1/runs/{id}` | `client.agent.queue(...)`, `client.runs.get(id)` |
| `POST /v1/automation/run-sse` | Streams events: `STARTED`, `STREAMING_URL`, `PROGRESS`, `HEARTBEAT`, `COMPLETE` (its `error` is a plain string) | `client.agent.stream(...)` |
| `POST /v1/automation/run-batch` | `{"runs": [...], "output_schema": {...}}`, 1 to 100 runs, one schema for all; returns `run_ids`. Poll many with `POST /v1/runs/batch` | REST or CLI |
| `POST /v1/runs/{id}/cancel` | Cancel an async, SSE or batch run | REST |

Request: `url` and `goal` (required); `output_schema`; `use_profile` (start from a saved signed-in session, a TinyProfile; `profile_id` for a specific one); `use_vault` (sign in with credentials from a connected password manager); `browser_profile` (`lite` or `stealth`); `proxy_config`; `agent_config.max_duration_seconds` (300 or more if set; `max_steps` and `mode` are beta and return 403 outside the beta); `webhook_url`. `profile_id` requires `use_profile: true`.

Run object: `run_id`, `status` (`PENDING`, `RUNNING`, `COMPLETED`, `FAILED`, `CANCELLED`), `result`, `error` (`category`, `message`, `retry_after`), `num_of_steps`, `streaming_url`.

## Workflow: a TinyAgent run you can trust

1. **Write a specific goal.** Name the fields you want and what to do on edge cases.
2. **Always pass an `output_schema`** with a `status` field and a `reason` field, and make only those two required:

```python
schema = {
    "type": "object",
    "properties": {
        "status": {"type": "string", "enum": ["success", "auth_required", "blocked", "incomplete"]},
        "reason": {"type": "string"},
        "items": {"type": "array", "items": {"type": "object", "properties": {
            "name": {"type": "string"}, "price": {"type": "number"}}}},
    },
    "required": ["status", "reason"],
}
```

3. **Start it async for anything that may take more than about 30 seconds**, and poll until `status` is final:

```python
run_id = client.agent.queue(url=url, goal=goal, output_schema=schema).run_id
run = client.runs.get(run_id)  # repeat every few seconds until COMPLETED, FAILED or CANCELLED
```

4. **Read the outcome in this order:**
   - `FAILED` or `CANCELLED`: read `error.category`. `SYSTEM_FAILURE`: retry, after `retry_after` seconds if set. `AGENT_FAILURE`: change the goal or URL before retrying. `BILLING_FAILURE`: the wallet needs funds (a billing-rejected run ends `CANCELLED`). `UNKNOWN`: usually retryable, but a run you cancelled yourself is `CANCELLED` with `UNKNOWN`, so do not retry those.
   - `COMPLETED`: read `result.status`. Only `success` means the goal was met. `auth_required` needs a TinyProfile or Vault; `blocked` may need `browser_profile: "stealth"` and a proxy; `incomplete` usually means the task was too big for one run, so split it.

## Common mistakes

- Passing `include_domains` as a list instead of one comma-separated string.
- Starting search pages at 1. The first page is `page=0`.
- Combining `recency_minutes` with `after_date` or `before_date`, or using date filters with `research_paper` (use `pub_year_min` / `pub_year_max`).
- Ignoring TinyFetch `errors[]`. The request returns HTTP 200 even when some URLs failed. Also treat a result with null `text` as failed.
- Short client timeouts. TinyFetch needs at least 150 s; a sync TinyAgent `/run` needs at least 120 s.
- Treating `COMPLETED` as success. A login wall, a bot check or a step limit usually still ends `COMPLETED` with `error: null`.
- Relying on the HTTP status of `/run`. Read `status` in the body.
- `output_schema` with a top-level array or type arrays. The top level must be an object (put a list in an array field) and nullable fields use `nullable: true`. Invalid schemas get HTTP 400.
- `use_profile: true` with no default TinyProfile set up returns 400. Set up the profile first, and add `use_vault: true` so a run can sign in again when the saved session has expired.
- Retrying the wrong 429. A per-minute limit carries `Retry-After`; an exhausted daily free allowance (`error.details.reason` is `free_allowance_exhausted`) has none and lasts until 00:00 UTC. A 402 `INSUFFICIENT_CREDITS` needs funds, not a retry.
- `description`, `additionalProperties`, `const`, `oneOf` or `examples` in `output_schema`. Only `type`, `properties`, `required`, `items`, `minItems`, `maxItems`, `minimum`, `maximum`, `enum`, `format`, `nullable`, `anyOf` and `propertyOrdering` are accepted.

## Verification checklist

- [ ] `TINYFISH_API_KEY` is set; REST calls send `X-API-Key`
- [ ] The cheapest API that does the job is used (Search, then Fetch, then Agent)
- [ ] Domain filters are comma-separated strings; pages start at 0
- [ ] TinyFetch code reads `errors[]` and null `text`
- [ ] Every TinyAgent call has an `output_schema` with `status` and `reason`, and code branches on `result.status`
- [ ] Long TinyAgent runs use `/run-async` or `/run-sse`, with a client-side deadline and cancel
- [ ] Retries follow `error.category` and `retry_after`
- [ ] One real call per API was made and its output checked

## Resources

- Docs index: https://docs.tinyfish.ai/llms.txt
- TinySearch reference: https://docs.tinyfish.ai/tinysearch/api/search.md
- TinyFetch reference: https://docs.tinyfish.ai/tinyfetch/api/fetch.md
- TinyAgent endpoints: https://docs.tinyfish.ai/tinyagent/api/agent/endpoints.md
- Runs, statuses and how a run ends: https://docs.tinyfish.ai/tinyagent/explanation/runs.md
- Output schema rules: https://docs.tinyfish.ai/tinyagent/api/agent/structured-output.md
- OpenAPI: https://agent.tinyfish.ai/v1/openapi/search, /fetch, /main
