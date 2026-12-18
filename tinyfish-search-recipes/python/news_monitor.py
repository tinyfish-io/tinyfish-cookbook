"""Print news on a topic from the last day that you have not seen before."""
import json
import os
import sys
from pathlib import Path

from tinyfish import TinyFish

os.environ.setdefault("TF_CLIENT_NAME", "cookbook-search-recipes")

topic = " ".join(sys.argv[1:]) or "AI agent regulation"
seen_file = Path(".seen_news.json")
seen = set(json.loads(seen_file.read_text())) if seen_file.exists() else set()

tf = TinyFish()
res = tf.search.query(topic, domain_type="news", recency_minutes=1440)

new = [r for r in res.results if r.url not in seen]
for r in new:
    print(f"{r.date or '':<12} {r.publisher or r.site_name or '':<24} {r.title}\n{'':<37}{r.url}")
if not new:
    print("No new stories.")

seen_file.write_text(json.dumps(sorted(seen | {r.url for r in res.results})))
