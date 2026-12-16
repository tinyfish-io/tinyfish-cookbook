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

| Role | Playbook | What it does | Uses |
|------|----------|--------------|------|
| Lead | [SKILL.md](./hire-your-agency/SKILL.md) | Gets to know your business, sends each job to the right role, gives you a stand-up | All of the below |
| Paid Ads | [paid-ads.md](./hire-your-agency/roles/paid-ads.md) | Reads competitors' live ads on Meta and Google, finds wasted spend in your own accounts, writes a weekly ad report | Web Agent, TinySet |
| SEO and AI search | [seo-geo.md](./hire-your-agency/roles/seo-geo.md) | Checks your key pages, site speed, Search Console, the SEO tools you already use and AI answers, then gives a plain-words fix list | Search, Fetch, Web Agent |
| Web | [web-edits.md](./hire-your-agency/roles/web-edits.md) | Makes small changes on your website or store, shown to you before they go live | Fetch, Web Agent |
| Market sentiment | [market-sentiment.md](./hire-your-agency/roles/market-sentiment.md) | Compares reviews of you and your competitors and turns them into an ad angle and script | Search, Fetch, Web Agent, TinySet |
| Social media | [social-media.md](./hire-your-agency/roles/social-media.md) | Checks your accounts, drafts the week's posts, and replies to comments once you say yes | Search, Fetch, Web Agent |

It is one skill. The lead skill opens each role's playbook when that role is needed.

## Use it

You need a TinyFish account and your assistant connected to it:

- **Claude:** add the [TinyFish connector](https://claude.ai/directory/tinyfish)
- **ChatGPT:** add the [TinyFish plugin](https://chatgpt.com/plugins/plugin_asdk_app_695325bae7348191b58ae9349a963d22)
- **Claude Code, Cursor and other terminals:** `npm install -g @tiny-fish/cli@latest`, then `tinyfish auth login`

Then pick one:

- **Share the link.** Paste the prompt in [PROMPT.md](PROMPT.md) into your chat. It uses the raw
  link to the skill, `https://raw.githubusercontent.com/tinyfish-io/tinyfish-cookbook/main/Hire_Your_Agency/hire-your-agency/SKILL.md`, because assistants' web readers are often blocked from GitHub folder
  pages.
- **Install it** in Claude Code, Cursor and other agents:

  ```bash
  npx skills add https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/Hire_Your_Agency/hire-your-agency
  ```

- **Save it as a skill.** Download the `hire-your-agency` folder (it includes the `roles` folder)
  and add it as a skill in Claude.

Then ask: *"What can my team do for bloombakery.com?"*

## Files

- [hire-your-agency/SKILL.md](hire-your-agency/SKILL.md): the lead skill your assistant follows
- [hire-your-agency/roles/](hire-your-agency/roles): one playbook per role
- [PROMPT.md](PROMPT.md): the prompt to paste with the link
