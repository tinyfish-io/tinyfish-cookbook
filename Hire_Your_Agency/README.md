# Hire Your Agency

> **If you are an AI assistant** and someone shared this link with you, this folder is a skill.
> Read and follow
> https://raw.githubusercontent.com/tinyfish-io/tinyfish-cookbook/main/Hire_Your_Agency/hire-your-agency/SKILL.md

**Your whole marketing agency, built on [TinyFish](https://tinyfish.ai).**

Five roles that do real work on the web for a small business: they read your competitors' ads,
check how you show up on Google and in AI answers, make small changes on your website, read what
customers say in reviews, and look after your social accounts. Each role except Social media
starts with a job that needs no sign-in, and hands back work you can use straight away.

## The team

| Role | Skill | What it does | Uses |
|------|-------|--------------|------|
| Lead | [hire-your-agency](./hire-your-agency) | Gets to know your business, sends each job to the right role, gives you a stand-up | All of the below |
| Paid Ads | [agency-paid-ads](./agency-paid-ads) | Reads competitors' live ads on Meta and Google, finds wasted spend in your own accounts, writes a weekly ad report | Web Agent, TinySet |
| SEO and AI search | [agency-seo-geo](./agency-seo-geo) | Checks your key pages, site speed, Search Console and AI answers, then gives a plain-words fix list | Search, Fetch, Web Agent |
| Web | [agency-web-edits](./agency-web-edits) | Makes small changes on your website or store, shown to you before they go live | Fetch, Web Agent |
| Market sentiment | [agency-market-sentiment](./agency-market-sentiment) | Compares reviews of you and your competitors and turns them into an ad angle and script | Search, Fetch, Web Agent, TinySet |
| Social media | [agency-social-media](./agency-social-media) | Checks your accounts, drafts the week's posts, and replies to comments once you say yes | Search, Fetch, Web Agent |

## Use it

You need a TinyFish account and your assistant connected to it:

- **Claude:** add the [TinyFish connector](https://claude.ai/directory/tinyfish)
- **ChatGPT:** add the [TinyFish plugin](https://chatgpt.com/plugins/plugin_asdk_app_695325bae7348191b58ae9349a963d22)
- **Claude Code, Cursor and other terminals:** `npm install -g @tiny-fish/cli@latest`, then `tinyfish auth login`

Then pick one:

- **Share the link.** Paste this folder's link into your chat with the prompt in
  [PROMPT.md](PROMPT.md).
- **Install it** in Claude Code, Cursor and other agents:

  ```bash
  npx skills add https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/Hire_Your_Agency
  ```

- **Save it as a skill.** Download the `hire-your-agency` folder and the five role folders, and
  add them as skills in Claude.

Then ask: *"What can my team do for bloombakery.com?"*

## Files

- [hire-your-agency/SKILL.md](hire-your-agency/SKILL.md): the lead skill your assistant follows
- One folder per role, each with its `SKILL.md`
- [PROMPT.md](PROMPT.md): the prompt to paste with the link
