#!/usr/bin/env python3
"""Scout the battle.training live leaderboard with TinyFish Remote Browser + MCP.

Combines TinyFish Remote Browser sessions (https://api.browser.tinyfish.ai over
Playwright CDP) with the battle.training Streamable HTTP MCP server
(https://api.battle.training/mcp) to inspect live ladder standings, discover
MCP tools, fetch the Season 3 starter controller, and emit a structured JSON
scouting report.

Run without credentials (live MCP discovery + starter validation):
    python3 scout.py --dry-run --out report.json

Run with TinyFish Remote Browser:
    export TINYFISH_API_KEY="your-tinyfish-key"
    python3 scout.py --out report.json
"""

from __future__ import annotations

import argparse
import json
import os
import sys
import urllib.error
import urllib.request
from pathlib import Path
from typing import Any

TINYFISH_BROWSER_API = "https://api.browser.tinyfish.ai"
BATTLE_SITE_URL = "https://battle.training/"
BATTLE_MCP_URL = "https://api.battle.training/mcp"
USER_AGENT = "tinyfish-cookbook/battle-training-scout"


def parse_mcp_response(raw_body: str) -> dict[str, Any]:
    """Parse either a plain JSON-RPC body or an SSE `data:` frame."""
    text = raw_body.strip()
    if not text:
        raise ValueError("Empty MCP response body")
    for line in text.splitlines():
        if line.startswith("data: "):
            payload = line[6:].strip()
            if payload:
                return json.loads(payload)
    return json.loads(text)


def mcp_call(method: str, params: dict[str, Any] | None = None, timeout: int = 20) -> dict[str, Any]:
    """Invoke a JSON-RPC 2.0 method on the battle.training Streamable HTTP MCP server."""
    body = json.dumps(
        {"jsonrpc": "2.0", "id": 1, "method": method, "params": params or {}}
    ).encode("utf-8")
    req = urllib.request.Request(
        BATTLE_MCP_URL,
        data=body,
        headers={
            "Content-Type": "application/json",
            "Accept": "application/json, text/event-stream",
            "User-Agent": USER_AGENT,
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:  # nosec B310
        data = parse_mcp_response(resp.read().decode("utf-8"))
    if "error" in data:
        raise RuntimeError(f"MCP error: {data['error']}")
    return data.get("result", {})


def extract_text(result: dict[str, Any]) -> str:
    """Extract concatenated text blocks from an MCP tool result."""
    return "\n".join(
        item.get("text", "")
        for item in result.get("content", [])
        if isinstance(item, dict) and item.get("type") == "text"
    ).strip()


def fetch_mcp_snapshot() -> dict[str, Any]:
    """Query battle.training MCP for available tools and starter metadata."""
    tools_res = mcp_call("tools/list")
    tool_names = [
        t.get("name", "")
        for t in tools_res.get("tools", [])
        if isinstance(t, dict)
    ]
    starter_text = extract_text(mcp_call("tools/call", {"name": "get_starter", "arguments": {}}))
    return {
        "mcp_url": BATTLE_MCP_URL,
        "tool_count": len(tool_names),
        "tools": tool_names,
        "starter_chars": len(starter_text),
        "starter_has_hello": "hello" in starter_text,
        "starter_has_tick": "tick" in starter_text,
    }


def create_tinyfish_session(api_key: str, *, timeout_seconds: int = 180) -> dict[str, Any]:
    """Create a TinyFish Remote Browser session and return session metadata with cdp_url."""
    body = json.dumps({"timeout_seconds": timeout_seconds}).encode("utf-8")
    req = urllib.request.Request(
        TINYFISH_BROWSER_API,
        data=body,
        headers={
            "X-API-Key": api_key,
            "Content-Type": "application/json",
            "User-Agent": USER_AGENT,
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=60) as resp:  # nosec B310
        return json.loads(resp.read().decode("utf-8"))


def close_tinyfish_session(api_key: str, session_id: str) -> None:
    """Best-effort cleanup of a TinyFish Remote Browser session."""
    req = urllib.request.Request(
        f"{TINYFISH_BROWSER_API}/{session_id}",
        headers={"X-API-Key": api_key, "User-Agent": USER_AGENT},
        method="DELETE",
    )
    try:
        with urllib.request.urlopen(req, timeout=20):  # nosec B310
            pass
    except urllib.error.URLError:
        pass


def scrape_arena_via_tinyfish(api_key: str, target_url: str = BATTLE_SITE_URL) -> dict[str, Any]:
    """Connect Playwright over CDP to a TinyFish browser and extract arena metadata."""
    from playwright.sync_api import sync_playwright

    session = create_tinyfish_session(api_key)
    session_id = session["session_id"]
    cdp_url = session["cdp_url"]
    try:
        with sync_playwright() as p:
            browser = p.chromium.connect_over_cdp(cdp_url)
            context = browser.contexts[0]
            page = context.pages[0] if context.pages else context.new_page()
            page.goto(target_url, wait_until="domcontentloaded", timeout=45000)
            title = page.title()
            headings = page.locator("h1, h2").all_inner_texts()[:10]
            links = page.locator("a[href*='/bots/']").evaluate_all(
                "els => els.slice(0, 15).map(e => ({text: (e.innerText || '').trim(), href: e.href}))"
            )
            browser.close()
        return {
            "session_id": session_id,
            "url": target_url,
            "title": title,
            "headings": [h.strip() for h in headings if h.strip()],
            "bot_links": links,
        }
    finally:
        close_tinyfish_session(api_key, session_id)


def build_report(mcp_snapshot: dict[str, Any], browser_snapshot: dict[str, Any] | None) -> dict[str, Any]:
    """Combine MCP discovery data and optional TinyFish browser scrape into one report."""
    return {
        "arena": BATTLE_SITE_URL,
        "mcp": mcp_snapshot,
        "tinyfish_browser": browser_snapshot,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(
        description="Scout battle.training with TinyFish Remote Browser and Streamable HTTP MCP."
    )
    parser.add_argument(
        "--dry-run",
        action="store_true",
        help="Skip TinyFish browser session and run live battle.training MCP discovery only.",
    )
    parser.add_argument(
        "--url",
        default=BATTLE_SITE_URL,
        help="Target battle.training URL for TinyFish browser scouting.",
    )
    parser.add_argument(
        "--out",
        type=Path,
        default=Path("battle_training_report.json"),
        help="Output JSON report path.",
    )
    args = parser.parse_args(argv)

    print(f"[1/3] Querying battle.training MCP ({BATTLE_MCP_URL})...")
    mcp_snapshot = fetch_mcp_snapshot()
    print(f"      Discovered {mcp_snapshot['tool_count']} MCP tools; starter={mcp_snapshot['starter_chars']} chars.")

    browser_snapshot: dict[str, Any] | None = None
    if args.dry_run:
        print("[2/3] Dry-run mode: skipped TinyFish Remote Browser session.")
    else:
        api_key = os.environ.get("TINYFISH_API_KEY", "").strip()
        if not api_key:
            print("Error: TINYFISH_API_KEY is not set. Export it or run with --dry-run.", file=sys.stderr)
            return 2
        print(f"[2/3] Launching TinyFish Remote Browser to scout {args.url}...")
        browser_snapshot = scrape_arena_via_tinyfish(api_key, target_url=args.url)
        print(f"      Captured title={browser_snapshot['title']!r}, bot_links={len(browser_snapshot['bot_links'])}.")

    report = build_report(mcp_snapshot, browser_snapshot)
    args.out.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
    print(f"[3/3] Wrote scouting report to {args.out}.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
