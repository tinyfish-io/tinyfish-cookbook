"""Drive a TinyFish remote browser with Playwright for Python.

    pip install playwright requests
    export TINYFISH_API_KEY=...
    python main.py
"""

import os

import requests
from playwright.sync_api import sync_playwright

API = "https://api.browser.tinyfish.ai"
HEADERS = {"X-API-Key": os.environ["TINYFISH_API_KEY"]}

# 1. Create a session. The response has the CDP WebSocket URL to connect to.
resp = requests.post(API, json={"timeout_seconds": 300}, headers=HEADERS, timeout=90)
resp.raise_for_status()  # a bad key or an empty wallet stops here with the HTTP status
session = resp.json()
print("session:", session["session_id"])

try:
    with sync_playwright() as p:
        # 2. Connect over CDP. No local browser download is needed.
        browser = p.chromium.connect_over_cdp(session["cdp_url"])
        context = browser.contexts[0]
        page = context.pages[0] if context.pages else context.new_page()

        # 3. Use Playwright as usual.
        page.goto("https://quotes.toscrape.com")
        quotes = page.locator(".quote").evaluate_all(
            "els => els.slice(0, 3).map(e => ({"
            " text: e.querySelector('.text').innerText,"
            " author: e.querySelector('.author').innerText }))"
        )
        for quote in quotes:
            print(f"{quote['author']}: {quote['text']}")
        page.screenshot(path="quotes.png")
        browser.close()
finally:
    # 4. End the session (otherwise it ends after timeout_seconds without CDP commands).
    requests.delete(f"{API}/{session['session_id']}", headers=HEADERS, timeout=30)
