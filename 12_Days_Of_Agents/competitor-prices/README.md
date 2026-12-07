# Competitor Prices

**Find out what everyone else charges for what you sell, and where your price sits.**

Part of [12 Days of Agents](https://tinyfish.ai/small-business): one job a day you can hand to an
AI agent to grow sales.

Tell your agent what you sell and where your customers are. It builds a table of 50
sellers, big retailers to small independent makers, with today's price, size or plan, stock and
deals, each row read from the seller's own page. Then it tells you the price range, how many
sellers you are cheaper than, and who is discounting right now.

## Why not just ask ChatGPT?

Ask a chatbot what candles cost and you get ten famous brands and prices from memory. This reads
50 sellers' own pages today, including the small shops search results bury, and hands you a
table with a link on every row that you can sort, share and refresh next week.

## Try it now

You need a TinyFish account and your agent connected to it:

- **Claude:** add the [TinyFish connector](https://claude.ai/directory/tinyfish)
- **ChatGPT:** add the [TinyFish plugin](https://docs.tinyfish.ai/plugins)
- **Claude Code, Cursor and other terminals:** `npm install -g @tiny-fish/cli@latest`, then `tinyfish auth login`

Then paste the prompt from [PROMPT.md](PROMPT.md) and change the parts in brackets. Or install the
skill so your agent knows the whole job:

```bash
npx skills add https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/12_Days_Of_Agents/competitor-prices
```

and just ask: *"What are other shops charging for 32 oz cold brew concentrate in the US? I charge $14.99."*

## What you get

- Every seller with product, size, today's price and price per unit
- In stock or not, plus sales, subscribe-and-save and free shipping offers
- A link to each product or pricing page, so you can check any row
- The price range, the middle price, and where yours sits
- A short list of what to act on: the cheapest serious rival, who is discounting, and gaps nobody fills

It works for products (coffee, candles, skincare, parts) and for plans (software tiers, API
pricing, service packages).

## Example

*"Sellers of website templates for local businesses like salons, dentists and dog groomers"* came
back with 49 different sellers in about 3 minutes: WordPress theme shops, Wix and Showit store
designers and solo Squarespace designers. Prices ran from $21 to $997 and the middle price was
$79, and 23 of the 49 were running a holiday sale that day. A studio charging $79 learned it sat
exactly in the middle: cheaper than 23 sellers, dearer than 23.

## How it works

The skill turns your answer into a [TinySet](https://docs.tinyfish.ai/tinyset) dataset spec, with
columns for price, size and stock and a filter that keeps out look-alike products. TinySet finds
the sellers, one row per seller so no big retailer crowds out the rest, and fills each row from the web. The agent then cleans the rows, works out price per
unit, flags prices that look like the wrong pack size, and writes up the result.

TinySet costs about $0.10 a row from your TinyFish wallet, so a 50-seller table is about $5. Ask for more rows if you want them.

## Files

- [SKILL.md](SKILL.md): the skill your agent follows
- [PROMPT.md](PROMPT.md): a single prompt to paste if you don't want to install the skill
