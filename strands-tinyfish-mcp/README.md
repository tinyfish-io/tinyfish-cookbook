# Web Search and Fetch with Strands Agents

Connect a Python [Strands](https://strandsagents.com/) agent to the hosted
TinyFish MCP server so it can search the web and read pages. The example
searches for Python's proposal for inline script metadata with TinyFish
`search`, then reads the top result with `fetch_content`.

## Quick start

Install [uv](https://docs.astral.sh/uv/getting-started/installation/) and set
`TINYFISH_API_KEY` to a key from the API Keys page at
[agent.tinyfish.ai](https://agent.tinyfish.ai/). Then, from the root of a
clone of this cookbook:

```sh
cd strands-tinyfish-mcp
uv run --locked python search_and_fetch.py
```

You should see `fetch_content` and `search` listed, followed by the page's
title, URL and the start of its text as markdown. This run calls both tools
directly, so it needs no AWS account or model credentials.

## Let a Strands agent call the tools

If your AWS credentials and Region are set up for
[Strands' default Amazon Bedrock provider](https://strandsagents.com/docs/user-guide/sdk/model-providers/amazon-bedrock/),
run this from the same directory. This step calls your model, which your
model provider may charge for.

```sh
uv run --locked python - <<'PY'
from strands import Agent
from search_and_fetch import tinyfish_client

agent = Agent(tools=[tinyfish_client()])
agent(
    "Use search to find the official Python proposal for inline script "
    "metadata. Use fetch_content to read it, then explain how the metadata "
    "block is delimited and cite the source URL."
)
PY
```

## How it works

```python
from strands.tools.mcp import MCPClient

client = MCPClient(
    url="https://agent.tinyfish.ai/mcp",
    headers={"X-API-Key": os.environ["TINYFISH_API_KEY"]},
    tool_filters={"allowed": ["search", "fetch_content"]},
)
```

- Strands' `MCPClient` connects to `https://agent.tinyfish.ai/mcp` over
  Streamable HTTP and sends your key in the `X-API-Key` header. The tool
  filter gives the agent only `search` and `fetch_content`.
- `search` takes a `query` and optional filters such as `include_domains`.
  The script passes the first result's URL to `fetch_content`, which returns
  the page as markdown.
- To give the agent more TinyFish tools (for example `run_web_automation` for
  multi-step tasks on a site), add their names to the filter. See the
  [TinyFish MCP guide](https://docs.tinyfish.ai/mcp-integration) for
  authentication options and the full tool list.

See the [Strands MCP tools guide](https://strandsagents.com/docs/user-guide/sdk/tools/mcp-tools/)
for more client options.
