# battle.training Arena Scout (TinyFish Remote Browser + MCP)

Combine **TinyFish Remote Browser** (Playwright over CDP) with the [battle.training](https://battle.training/) Streamable HTTP MCP server (`https://api.battle.training/mcp`) to scout the live tank-battle arena, extract public bot profiles, discover MCP tools, and inspect the Season 3 starter controller.

## Features

- **TinyFish Remote Browser CDP:** Spins up a cloud browser session via `POST https://api.browser.tinyfish.ai`, scrapes public arena headings and bot links over Playwright CDP, and automatically cleans up the session on exit.
- **Streamable HTTP MCP Client:** Queries `tools/list` and `get_starter` on `https://api.battle.training/mcp` using stdlib `urllib` (supports both JSON and SSE responses).
- **Credential-Free `--dry-run`:** Verifies live MCP connectivity and emits a structured JSON report without requiring a `TINYFISH_API_KEY`.

## Setup

```bash
pip install -r requirements.txt
```

## Usage

### Dry-run (live MCP only, no API key required)

```bash
python3 scout.py --dry-run --out report.json
```

### Full run with TinyFish Remote Browser

```bash
export TINYFISH_API_KEY="your-tinyfish-api-key"
python3 scout.py --out report.json
```

### Offline tests

```bash
pytest -q
```
