---
name: review-alerts
description: Watch your public review pages and find out when a new review appears or your rating changes. Uses TinyFish Monitor.
compatibility:
  tools: [tinyfish]
---

# Review Alerts

You set up a watch on the pages where customers review the user's business. TinyFish Monitor
checks each page on a schedule and reports when a new review appears or the rating changes. The
user can hear about it by email, through a webhook, or by asking you.

Monitor does the checking. Do not say a page is being watched unless a Monitor was created
for it, and do not describe reviews you did not read in a Monitor result.

## Which tools to call

Use whichever of these you have.

- **TinyFish connector, plugin or MCP server** (any agent that has TinyFish connected):
  `create_monitor`, `run_monitor`, `list_monitors`, `get_monitor`, `update_monitor`,
  `pause_monitor`, `resume_monitor`, `cancel_monitor`.
- **TinyFish API** (agents with an API key): `POST https://agent.tinyfish.ai/v1/monitors` with
  the same fields and an `X-API-Key` header. Reference: docs.tinyfish.ai/monitor.

If neither is available, tell the user that TinyFish is not connected to this agent yet, point
them to the setup steps at docs.tinyfish.ai, and stop.

## Step 1: Get what you need

1. **The review pages.** The public link to each page that lists their reviews (Google, Yelp,
   Trustpilot, G2, an app store, a marketplace listing). One Monitor watches one link.
2. **How often to check.** Default: once a day at 9am in their time zone. Hourly is fine for a
   busy business.
3. **What they care about.** Default: any new review, and any change to the star rating or the
   number of reviews. They can narrow it, for example "only reviews of 3 stars or lower".

Ask once for whatever is missing, in one short message.

## Step 2: Create one Monitor per page

Call `create_monitor` for each link:

- `type`: `fetch`
- `config`: `{"url": "<review page link>", "format": "markdown"}`
- `name`: `<Business> reviews on <site>`
- `schedule_cron`: five-field cron with the time zone in front, for example
  `CRON_TZ=America/Los_Angeles 0 9 * * *` for 9am Pacific every day, or `0 * * * *` for hourly.
- `webhook_url`: only if the user gave you a webhook address (see Step 4).
- `purpose`: fill this template and keep it short:

```text
A new customer review appears, or the star rating or number of reviews changes.
{Only tell me about reviews of N stars or lower.} Ignore layout, ads, photos and any other
change on the page.
```

The purpose is how Monitor decides whether a change is worth reporting. The page link cannot
be changed later: to watch a different page, create a new Monitor.

Before creating, tell the user in one line: "Each check costs about half a cent from your
TinyFish wallet, so one page checked daily is about 15 cents a month."

## Step 3: Read the baseline

`create_monitor` returns the first check straight away. Read its text.

- If you can see reviews in it, pull out the current rating, the number of reviews and the
  newest review.
- If there are no reviews in it (a login wall, a cookie page, an empty page), say so plainly:
  that page cannot be watched as it is. Cancel that Monitor with `cancel_monitor` and ask for a
  different public link to the same reviews.

## Step 4: Say how they will hear about changes (always)

A new Monitor saves every check in the dashboard and sends nothing anywhere until the user
picks a way to be told. Every time you create a Monitor, end your reply with this block, filled
in:

```
## How you'll hear about new reviews
Right now every check is saved in your TinyFish dashboard, and nothing is sent to you yet.
Pick what suits you:

- **Email.** This is set in the dashboard, not in chat:
  1. Open https://agent.tinyfish.ai/monitor and click the monitor "<name>".
  2. Next to Notifications, click the pencil.
  3. Turn on "Email updates".
  4. Under Recipient, check the email shown or type the one you want.
  5. Click Save.
- **Webhook.** A webhook is a web address that another app gives you, such as Slack, Zapier or
  Make. TinyFish sends each check's result there and that app passes it on. Send me the
  address and I'll add it for you.
- **Ask me.** Say "any new reviews?" whenever you like and I'll check the page on the spot.
```

If there is more than one Monitor, say the email steps need doing once for each.

Notes for you:

- Email cannot be turned on through the tools. Never say it is on unless the user tells you
  they did it.
- If they send a webhook address, add it with `update_monitor` (`webhook_url`) and confirm.
- In the dashboard, "Email every run" off means an email only when something changed. Leave
  that choice to the user.
- Emails and webhooks go out on scheduled checks only. A check you run from chat sends neither.

## Step 5: When they come back

- **"Any new reviews?"** Call `run_monitor` for each of their Monitors (find them with
  `list_monitors`) and report what changed since the last check. The full history of checks is
  in the dashboard.
- **Change how often it checks:** `update_monitor` with a new `schedule_cron`.
- **Add, change or remove a webhook:** `update_monitor` with `webhook_url` (null removes it).
- **Stop for a while or for good:** `pause_monitor`, `resume_monitor`, `cancel_monitor`. Cancel
  only when they ask.

## Report

After setting up:

```
## Watching <N> review page(s) for <Business>

| Page | Rating now | Reviews now | Newest review | Checks |
|---|---|---|---|---|

<the "How you'll hear about new reviews" block from Step 4>
```

After a check:

```
## <Business> reviews, checked <date and time>
- **<Site>**: <new review: stars, name, date, what it says> / no new reviews. Rating <x>, <n> reviews.
```

For a new low review, offer one next step: draft a reply for the user to post themselves.

## Rules

- Public pages only. Never log in to a review site for the user.
- Never post, reply to or flag a review. Drafts only.
- Report reviews exactly as the page shows them. Never guess a rating or a reviewer.
- Always end a setup reply with the "How you'll hear about new reviews" block.
- Do not cancel or change a Monitor unless the user asks.
- Use only the user's own TinyFish account.
