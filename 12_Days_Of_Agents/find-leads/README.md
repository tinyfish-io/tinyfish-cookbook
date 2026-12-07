# Find Leads

**Get a list of real businesses that could buy from you, with the reason each one fits.**

Part of [12 Days of Agents](https://tinyfish.ai/small-business): one job a day you can hand to an
AI agent to grow sales.

Tell your agent what you sell and who buys it. It builds a list of 50 matching
businesses, each with one line of evidence from their own website for why they fit and the contact
they publish for enquiries. Then it tells you which ones to contact first.

## Why not just ask ChatGPT?

Ask a chatbot for shops that could stock your candles and you get a dozen well-known names, some
closed, none checked. This finds 50 real businesses, including the small ones that never rank in
search, reads each one's own site for proof it fits, and hands you a list you can sort, share,
export and add to.

## Try it now

You need a TinyFish account and your agent connected to it:

- **Claude:** add the [TinyFish connector](https://claude.ai/directory/tinyfish)
- **ChatGPT:** add the [TinyFish plugin](https://docs.tinyfish.ai/plugins)
- **Claude Code, Cursor and other terminals:** `npm install -g @tiny-fish/cli@latest`, then `tinyfish auth login`

Then paste the prompt from [PROMPT.md](PROMPT.md) and change the parts in brackets. Or install the
skill so your agent knows the whole job:

```bash
npx skills add https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/12_Days_Of_Agents/find-leads
```

and just ask: *"I roast coffee in Austin. Find cafes that could stock my beans."*

## What you get

- Businesses that match your ideal customer, each checked on their own website
- Why each one fits, with the evidence (for example, "rotates guest roasters, lists Parlor and Huckleberry")
- What they use now, their size, and the email or phone they publish for enquiries
- A ranked list: who to contact first, who is worth a look, and the long shots
- On request, a short first message for each top lead, written around why they fit, for you to send

It works for local businesses (cafes, gyms, salons, shops) and for companies (startups on a given
stack, agencies, SaaS by stage).

## Example

*"Salon business coaches and consultants in the US, skipping anyone who sells websites"* came back
with 50 coaches in about 4 minutes, each with evidence from their own site. 30 publish an email or
phone, and 13 more have a contact page. One of them, for example: *"His site states he runs
business coaching and education teaching independent hairstylists and salon suite owners to grow
clientele"*, with 346,000+ podcast downloads.

## What it won't do

It finds and qualifies leads. It never sends messages, fills in contact forms or signs you up for
anything. It only collects contact details a business publishes for enquiries, never personal
emails.

## How it works

The skill turns what you said into one signal a web page can show (a guest roaster on the menu,
a job post, a tool in the footer) and writes a [TinySet](https://docs.tinyfish.ai/tinyset) dataset
spec around it, with a filter that keeps out chains and competitors. TinySet finds the businesses
and fills each row from the web. The agent ranks them by how strong the evidence is.

TinySet costs about $0.10 a row from your TinyFish wallet, so a 50-lead list is about $5. Ask for more rows if you want them.

## Files

- [SKILL.md](SKILL.md): the skill your agent follows
- [PROMPT.md](PROMPT.md): a single prompt to paste if you don't want to install the skill
