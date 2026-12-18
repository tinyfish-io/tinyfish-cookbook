# 12 Days of Agents

One small-business job a day that you can hand to an AI agent, from December 8 to December 23.
Each day is a skill your agent follows, built on [TinyFish](https://tinyfish.ai). See the
campaign at [tinyfish.ai/small-business](https://tinyfish.ai/small-business).

| Day | Skill | What it does | Uses |
|-----|-------|--------------|------|
| 1 | [competitor-prices](./competitor-prices) | Builds a table of what competitors charge, read from their own pages, and shows where your price sits | TinySet |
| 2 | [checkout-testing](./checkout-testing) | Walks your checkout as a new customer, tries a promo code, stops before paying and reports what broke | Web Agent |
| 3 | [find-leads](./find-leads) | Finds businesses that match your ideal customer, with evidence from their own site and their public contact | TinySet |
| 4 | [compare-vendors](./compare-vendors) | Writes a cited report comparing the vendors or suppliers you could buy from, with a top three | TinyResearch |
| 5 | [form-outreach](./form-outreach) | Sends your pitch through the contact or wholesale form on each site in a list, once per site | Web Agent |
| 6 | [review-alerts](./review-alerts) | Watches your review pages and tells you when a new review appears or your rating changes | Monitor |
| 7 | [social-inbox](./social-inbox) | Reads the DMs, comments and mentions in your own accounts and lists who is asking about price, availability or an order, with a drafted reply for each | Web Agent + TinyProfile |
| 8 | [ad-spend-check](./ad-spend-check) | Lists every campaign in your own ad accounts with its spend, clicks and results, and flags spend with nothing to show for it and rejected ads. The day 8 video starts with competitors' ads from the public Meta Ad Library | Web Agent + TinyProfile |
| 9 | [search-console-check](./search-console-check) | Lists the pages Google has not indexed and why, from your Search Console, reads the missing ones to find the cause, and checks your key pages for a missing title, description or canonical | Web Agent + TinyProfile, Fetch |
| 10 | [listing-fixes](./listing-fixes) | Finds product listings with a missing description or photo or an old detail, drafts the fixes and updates only the ones you approve | Web Agent + TinyProfile |
| 11 | [website-edits](./website-edits) | Finds every page on your WordPress, Squarespace or Wix site that shows an old price or detail, shows the change, edits only what you approve and checks the live page | Web Agent + TinyProfile, Fetch |
| 12 | [conversion-check](./conversion-check) | Checks that Google Analytics records visits on your key pages, then shows which landing pages and traffic sources turn into sales and which get visits and nothing else | Web Agent + TinyProfile, Fetch |

## Use a skill

You need a TinyFish account and your agent connected to it:

- **Claude:** add the [TinyFish connector](https://claude.ai/directory/tinyfish)
- **ChatGPT:** add the [TinyFish plugin](https://docs.tinyfish.ai/plugins)
- **Claude Code, Cursor and other terminals:** `npm install -g @tiny-fish/cli@latest`, then `tinyfish auth login`

Then install the day's skill, for example:

```bash
npx skills add https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/12_Days_Of_Agents/competitor-prices
```

Or open the day's `SKILL.md`, copy it, and save it as a skill in Claude or ChatGPT.
