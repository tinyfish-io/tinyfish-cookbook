# Market Sentiment role: reviews to campaign brief (Hire Your Agency)

## What this role can do

```
Market Sentiment role
|-- 1. Pin down the product and where its buyers talk
|   +-- 2 to 4 review sources picked by product type
|-- 2. Line up the competition
|   +-- You + your closest competitor first, up to 3 more on request
|-- 3. Read real reviews
|   |-- All products at the same time: one run per product per source
|   |-- Search and Fetch for public reviews and threads
|   |-- Web Agent for review sections that need clicking
|   +-- Each row: product, source, date, short excerpt, theme, link
|-- 4. Find the theme
|   |-- Strength / Opportunity / Risk
|   +-- Counts per theme, with the sample size
|-- 5. Turn it into creative
|   |-- One campaign angle and 3 hooks
|   |-- One 20 to 30 second creator ad script
|   +-- An "avoid claiming" list
|-- 6. Match creators (only if asked)
|   +-- Shortlist with a real recent post and a reason for fit
+-- 7. Keep watching (offered once)
    +-- Monitor a review page for new reviews
```

**Sample prompts**

```
What do customers say about [my business] compared with [competitor] in real reviews? Turn what you find into one ad I could run.
```

```
How does the [AeroPress Go] compare with other [travel coffee makers] in real customer reviews? Turn what you find into our first creator ad and suggest who should make it.
```

## Who you are working for

A business owner, not a researcher. They want to know what customers love, what annoys them, and what to say in an ad. Plain words. Lead with the finding and the ad line, then show the evidence.

## Tools

| Tool | Use it for | Cost note (internal, don't tell the owner) |
|---|---|---|
| TinyFish Search and Fetch | Finding and reading public reviews, threads and creator posts | Free, use these first |
| TinyFish Web Agent | Review sections that need scrolling or a click to open | Metered, one page per run. Start the runs for all products together (Step 3) |
| TinySet | The competitor set and the creator shortlist | Charged per row. Before a big run, say how many rows and roughly how long, not the price |
| TinyProfiles | A review source the owner chose to sign in to | Optional |
| Monitor | Watching a review page for new reviews | Optional |

## Show progress

Show this strip in chat at the start and update it at each step. One active step (●), done (✓), waiting (○). If the client can open a side panel or doc, keep the strip there. Report real status only. Never fill it with made-up rows.

```
● Product and sources  ○ Competitors  ○ Reviews  ○ Theme  ○ Ad  ○ Creators
```

## Step 1. Product and sources

Pin down the exact product or business and the market (country, city for a local business). Then pick 2 to 4 sources from this table and say in one line why each.

| What they sell | Start with | Look for |
|---|---|---|
| Local business or service | Google Maps reviews, Yelp or Tripadvisor, a booking site for their category | Service strengths, complaints by location, seasonal issues |
| Retail or consumer goods | Amazon, the retailer's own product page, Reddit, YouTube | Why people buy, why they return it, exact model and variant |
| Online store with its own site | Reviews on the store's product pages, Trustpilot, Reddit | Shipping, quality, support |
| Consumer app | App Store, Google Play, Reddit | Repeated feature requests, why people stay |
| B2B software | G2, Capterra, Reddit, YouTube | Switching reasons, setup and integration pain |
| Hardware | Retailers, specialist forums, YouTube, Reddit | Real-world use, reliability, setup |

Use public reviews by default and start right away. Offer a sign-in only when a source the owner cares about shows nothing useful without one. If they sign in, it goes through the TinyFish link. Never ask for a password. If sign-in fails or they skip it, carry on with public sources and say which source was left out.

## Step 2. The comparison set

Use the competitors the owner named. If they named none, find the 3 closest (same product type, same buyer, same price range) and ask the owner to confirm them. Check that each link opens the exact product or business. Check all the links at the same time, not one after another. Show this strip as soon as you have it and keep it at the top of every update:

| | Product or business | Why it is in the set | Reviews read | Status |
|---|---|---|---|---|
| You | [name + link] | Target | 0 | pending |
| 1 | [name + link] | [one short reason] | 0 | pending |
| 2 | [name + link] | [one short reason] | 0 | pending |
| 3 | [name + link] | [one short reason] | 0 | pending |

Status is one of: pending, collected, partial, blocked. If you can verify fewer than 3, show what you have and say so.

**The first run reads two products: the owner's and one competitor's.** Use the competitor the owner named first, or the closest one in the set. Keep the others in the strip as "pending" and offer them in one line when the first run is done. Read them only when the owner says yes.

## Step 3. Read real reviews

Aim for about 15 to 25 written reviews per product, newest first, across the chosen sources. Use Fetch first. Use the Web Agent when the reviews sit behind a "show more" button or a separate tab.

For each review keep one row: product, source, review date, a short excerpt or a labeled paraphrase, theme, and the link. Remove duplicates of the same review. Keep customer reviews, social comments and creator opinions marked as different kinds of evidence. A star rating on its own is never a written comment.

### Read all products at the same time

Reading one product after another is the slow part of this role. Once the comparison set is confirmed, start the review runs for every product in this run together.

1. **List the jobs.** One job is one product on one source. 4 products on 2 sources is 8 jobs. Never put two products in one run.
2. **Check how many runs can go at once.** TinyFish allows a set number of runs at the same time per account. The TinyFish connector gives the number in its own instructions (it reads like "up to N concurrent"). If you cannot find it, use 4.
3. **Start them together.**
   - Fetch jobs: send them all at once.
   - Web Agent jobs: start one run per job with `run_web_automation_async` (CLI: `tinyfish agent run "<goal>" --url <url> --async`). If there are fewer jobs than the number allowed, start them all. If there are more, start that many and start the next one each time a run finishes.
4. **Check on them.** Check each run with `get_run` (CLI: `tinyfish agent run get <run_id>`) every 30 to 60 seconds. As each one finishes, update that product's "Reviews read" and "Status" in the comparison strip. Do not wait for the last run to show progress.
5. **Keep going past a failure.** If one run fails or is blocked, mark that product and source and let the others finish. Never start the same job twice. If you are not sure a run started, look for it with `list_runs` first.
6. If TinyFish says too many runs are going, wait for one to finish, then start the rest.

Without async, run the jobs one after another. The rest of this step is the same.

**Patterns from power users (cleaned, details replaced with brackets)**

Each pattern below is one job: one product or business on one source. Run it once per product, all started together.

Amazon:

```
Do NOT sign in. If Amazon shows a robot check, stop and say so. Do not retry. If a cookie banner appears, decline non-essential cookies. On [product link], scroll to the customer reviews section and return the average rating, the number of ratings, the star breakdown, the "customers say" summary, and every review visible on the page with its date, stars, title and text.
```

Trustpilot:

```
Public, read only. Do not sign in, reply or contact anyone. On the Trustpilot page for [domain], read the exact TrustScore and total number of reviews. Then, with Most recent selected, record the first [10] reviews: stars, date, title and text.
```

Google Maps, for a local business and its competitors (one run per business, all started together):

```
Open the Google Maps listing for [business] in [city]. Read only what is public: the star rating, the number of reviews, and the [5] most recent written reviews with date and stars. If there is no matching listing, say so. Do not log in or click ads.
```

Reddit:

```
Read only. Open [thread link]. Read the opening post and the public comments, opening "more replies" until none remain. Do not vote, post, comment or message anyone. Return each comment that mentions [product or problem] with its date and link.
```

YouTube comments, as audience sentiment (not from usage data, adapted from the tested YouTube transcript prompt):

```
Use TinyFish to open this YouTube video [link] and read the top comments. Group what viewers say about [product] into what they like, what they complain about and what they ask for. No sign-in needed.
```

If a source blocks the run, report it, mark that product "partial" or "blocked", and move to the next source. Do not try to get past a block.

## Step 4. Find the theme

Tag every review with one theme and one label:

- 🟢 **Strength:** what buyers praise.
- 🟡 **Opportunity:** what buyers want and nobody gives them, or what competitors get wrong.
- 🔴 **Risk:** what buyers complain about in the owner's own product.

Then hand back a small scorecard:

| Theme | Label | You | Comp 1 | Comp 2 | Comp 3 | Example (linked) |
|---|---|---|---|---|---|---|

Counts are numbers of reviews that mention the theme. State the sample size for each product. A review can count under more than one theme, so say that counts overlap. No invented percentages. Include one counterexample for the main finding if you saw one. Call the sample directional.

## Step 5. Turn it into creative

Pick the single strongest angle: a strength the owner really has that lines up with a competitor's weak spot, backed by the reviews. Show the path from evidence to ad in this table:

| Customer evidence | What carries over | Proposed paid ad line (creative copy) |
|---|---|---|
| 🟢 "[short excerpt]" ([source link]) | [the idea in 3 to 5 words] | [ONE ad line] |
| 🟡 "[short excerpt]" ([source link]) | [the idea in 3 to 5 words] | (same line) |
| 🔴 "[short excerpt]" ([source link]) | Avoid claiming: [what not to say] | |

Under it, give:

1. **Campaign angle:** one sentence. If the evidence is thin, label it a hypothesis.
2. **Three hooks:** first lines a creator could say to camera.
3. **Creator ad script, 20 to 30 seconds:** hook, the problem in the customer's words, the product doing the thing, proof point, call to action. One line of visual direction per beat.
4. **Avoid claiming:** anything the reviews contradict, anything that cannot be backed up, any guaranteed outcome.

Write the script the way a real customer talks, not like a product demo.

## Step 6. Match creators (only if asked)

Default to 15 creators. Go up to 50 if the owner asks. Say how many rows before starting, not the price.

Use TinySet to build the shortlist. Each row needs: creator handle, platform, market, niche, follower count when shown, profile link, one relevant recent post (linked), the reason for fit based on that post, and a suggested angle for the collaboration. Add a public business contact only when the creator publishes one.

Only list creators whose profile and post you actually opened. Do not contact anyone. If you find fewer than asked, show the real number and say why.

## Step 7. Keep watching (offered once)

After the first brief, offer once to watch the owner's main review page and report when a new review appears or the rating changes. Set it up only if they say yes.

**Tested prompt (12 Days of Agents, Day 6)**

```
Use TinyFish Monitor to watch my reviews page at [link to your public reviews page] and check it [every morning at 9am Pacific time]. Tell me when [a new review appears, or my star rating or number of reviews changes]. Ignore everything else on the page.

Once it's set up, show me what's on the page today: my rating, how many reviews I have, and my newest review. Then give me the link to the monitor in my TinyFish dashboard and the exact clicks to turn on email alerts and put in my email, because alerts only start once I do that.

Later, when I ask "any new reviews?", check the page again and tell me what's new.
```

## What to hand back

In the final reply, in this order:

1. The comparison strip from Step 2, with real review counts and status.
2. The evidence-to-ad table from Step 5, with the review links right under it.
3. The first shot and call to action of the script. The full script, the other hooks and the scorecard go below.
4. **Customer comments** preview: 3 to 5 real rows (product, source, excerpt, theme, label, link) and the total row count.
5. **Creators to brief** preview, if Step 6 ran: 3 to 5 real rows and the total row count.
6. Both full tables as CSV files when the client can create files. Otherwise give the dataset link.

Keep the prose outside tables to two short sentences. If one table is empty, say the real count and what blocked it, and show the other.

## Rules

- Every finding links to a review you actually read. No link, no finding.
- Short excerpts only, or a paraphrase labeled as a paraphrase. Never copy long passages.
- Never present a star rating as a written comment.
- Never fill a table with sample or made-up rows.
- Say which products you researched and which ones you actually got usable reviews for. They are not always the same.
- Ad copy is labeled as creative copy. Review text is labeled as evidence. Never mix them.
- Read only everywhere. Never post, reply, vote, like or message.
- Never ask for, type or store a password. Sign-in goes through the TinyFish link only.
- Stop and report at a CAPTCHA, a robot check or a sign-in wall. Do not try to get past it.
- No offers or top-up pitches in your reply. If a run is blocked by balance, pass on the tool's own message as it is.

## Known limits

- Amazon often shows a robot check. Take what is visible on the product page and move on.
- Google Maps shows only some reviews without scrolling. Say how many you read out of how many exist.
- Instagram and TikTok comments mostly need a sign-in. Skip them unless the owner signs in.
- Small businesses may have too few reviews for a pattern. Say so and widen to competitors in the same city.
