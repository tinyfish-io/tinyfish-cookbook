"""Offline unit tests for battle-training-scout/scout.py."""

from __future__ import annotations

import json
import sys
from pathlib import Path

import pytest

sys.path.insert(0, str(Path(__file__).resolve().parent))
import scout as mod  # noqa: E402


def test_parse_mcp_response_json_and_sse() -> None:
    raw = json.dumps({"jsonrpc": "2.0", "id": 1, "result": {"tools": [{"name": "get_starter"}]}})
    assert mod.parse_mcp_response(raw)["result"]["tools"][0]["name"] == "get_starter"

    sse = 'event: message\ndata: {"jsonrpc":"2.0","id":1,"result":{"ok":true}}\n\n'
    assert mod.parse_mcp_response(sse)["result"]["ok"] is True

    with pytest.raises(ValueError):
        mod.parse_mcp_response("  ")


def test_extract_text_concatenates_blocks() -> None:
    res = {"content": [{"type": "text", "text": "line1"}, {"type": "image"}, {"type": "text", "text": "line2"}]}
    assert mod.extract_text(res) == "line1\nline2"


def test_build_report_structure() -> None:
    mcp_snap = {"mcp_url": mod.BATTLE_MCP_URL, "tool_count": 21, "tools": ["get_starter"]}
    browser_snap = {"session_id": "s1", "title": "battle.training", "bot_links": []}
    report = mod.build_report(mcp_snap, browser_snap)
    assert report["arena"] == mod.BATTLE_SITE_URL
    assert report["mcp"]["tool_count"] == 21
    assert report["tinyfish_browser"]["session_id"] == "s1"


def test_main_dry_run_writes_report(tmp_path: Path, monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setattr(
        mod,
        "fetch_mcp_snapshot",
        lambda: {
            "mcp_url": mod.BATTLE_MCP_URL,
            "tool_count": 21,
            "tools": ["get_starter", "controller_api"],
            "starter_chars": 5800,
            "starter_has_hello": True,
            "starter_has_tick": True,
        },
    )
    out = tmp_path / "report.json"
    rc = mod.main(["--dry-run", "--out", str(out)])
    assert rc == 0
    saved = json.loads(out.read_text(encoding="utf-8"))
    assert saved["mcp"]["tool_count"] == 21
    assert saved["tinyfish_browser"] is None
