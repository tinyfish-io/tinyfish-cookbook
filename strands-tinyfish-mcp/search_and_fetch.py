"""Connect a Strands agent to the hosted TinyFish MCP server.

Runs TinyFish `search` and `fetch_content` directly through Strands'
MCPClient, so no model credentials are needed.
"""

import json
import os

from strands.tools.mcp import MCPClient

TINYFISH_MCP_URL = "https://agent.tinyfish.ai/mcp"
WEB_TOOLS = ["search", "fetch_content"]


def tinyfish_client() -> MCPClient:
    api_key = os.environ.get("TINYFISH_API_KEY")
    if not api_key:
        raise SystemExit("Set TINYFISH_API_KEY to your TinyFish API key.")
    return MCPClient(
        url=TINYFISH_MCP_URL,
        headers={"X-API-Key": api_key},
        tool_filters={"allowed": WEB_TOOLS},
    )


def call(client: MCPClient, tool: str, arguments: dict) -> dict:
    result = client.call_tool_sync(tool_use_id=tool, name=tool, arguments=arguments)
    text = next((block["text"] for block in result["content"] if "text" in block), "")
    if result["status"] != "success":
        raise SystemExit(f"{tool} failed: {text}")
    payload = result.get("structuredContent")
    if not isinstance(payload, dict) or "results" not in payload:
        payload = json.loads(text)
    return payload


def main() -> None:
    with tinyfish_client() as client:
        available = {tool.tool_name for tool in client.list_tools_sync()}
        missing = set(WEB_TOOLS) - available
        if missing:
            raise SystemExit(f"Missing MCP tools: {', '.join(sorted(missing))}")
        print(f"Connected tools: {', '.join(sorted(available))}")

        found = call(
            client,
            "search",
            {
                "query": "PEP 723 inline script metadata",
                "include_domains": "peps.python.org",
            },
        )
        if not found.get("results"):
            raise SystemExit("search returned no results; try another query.")
        source = found["results"][0]

        fetched = call(
            client, "fetch_content", {"urls": [source["url"]], "format": "markdown"}
        )
        if not fetched.get("results"):
            raise SystemExit(f"fetch_content returned no page: {fetched.get('errors')}")
        page = fetched["results"][0]

    print(
        f"\n{page.get('title') or source['title']}\n{page.get('final_url') or page['url']}"
    )
    print(f"\n{(page.get('text') or '')[:800]}")


if __name__ == "__main__":
    main()
