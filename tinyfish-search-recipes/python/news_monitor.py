"""Print news on a topic from the last day that you have not seen before."""
import json
import os
import re
import sys
from datetime import date, datetime, timedelta
from pathlib import Path

from tinyfish import TinyFish

os.environ.setdefault("TF_CLIENT_NAME", "cookbook-search-recipes")

topic = " ".join(sys.argv[1:]) or "AI agent regulation"
seen_file = Path(".seen_news.json")
seen = set(json.loads(seen_file.read_text())) if seen_file.exists() else set()

tf = TinyFish()
res = tf.search.query(topic, domain_type="news", recency_minutes=1440)

UNITS = {"minute": "minutes", "hour": "hours", "day": "days", "week": "weeks"}


def day(raw):
    """Turn "4 hours ago" or an ISO timestamp into YYYY-MM-DD."""
    if not raw:
        return ""
    m = re.match(r"(\d+) (minute|hour|day|week)s? ago", raw)
    if m:
        return (datetime.now() - timedelta(**{UNITS[m[2]]: int(m[1])})).date().isoformat()
    try:
        return date.fromisoformat(raw[:10]).isoformat()
    except ValueError:
        return raw


# Newest first; publisher goes last so wide characters can't break alignment.
new = sorted((r for r in res.results if r.url not in seen), key=lambda r: day(r.date), reverse=True)
for r in new:
    print(f"{day(r.date):<12} {r.title}\n{'':<13}{r.publisher or r.site_name or ''} · {r.url}")
if not new:
    print("No new stories.")

seen_file.write_text(json.dumps(sorted(seen | {r.url for r in res.results})))
