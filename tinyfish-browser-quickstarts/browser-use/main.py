"""Run a browser-use agent on a TinyFish remote browser.

    pip install "browser-use>=1.0" requests
    export TINYFISH_API_KEY=...
    export OPENAI_API_KEY=...        # or pass any other model browser-use supports
    python main.py
"""

import asyncio
import os

import requests
from browser_use import Agent, Browser, ChatOpenAI

API = "https://api.browser.tinyfish.ai"
HEADERS = {"X-API-Key": os.environ["TINYFISH_API_KEY"]}


async def run(cdp_url: str) -> None:
    # Point browser-use at the TinyFish session instead of launching Chrome locally.
    browser = Browser(cdp_url=cdp_url)
    agent = Agent(
        task="Open https://quotes.toscrape.com and list the authors of the first three quotes.",
        llm=ChatOpenAI(model="gpt-5.6-luna"),
        browser=browser,
    )
    result = await agent.run()
    print(result.final_result())


def main() -> None:
    # 1. Create a session. The response has the CDP WebSocket URL to connect to.
    resp = requests.post(API, json={"timeout_seconds": 600}, headers=HEADERS, timeout=60)
    resp.raise_for_status()  # a bad key or an empty wallet stops here with the HTTP status
    session = resp.json()
    print("session:", session["session_id"])
    try:
        asyncio.run(run(session["cdp_url"]))
    finally:
        # 2. End the session (otherwise it ends after timeout_seconds without CDP commands).
        requests.delete(f"{API}/{session['session_id']}", headers=HEADERS, timeout=30)


if __name__ == "__main__":
    main()
