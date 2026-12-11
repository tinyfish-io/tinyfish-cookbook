---
name: agency-web-edits
description: Web role in the TinyFish Hire Your Agency bundle. Use when a business owner wants a small change made on their own website or store (address, hours, prices, text, SEO title and description, image alt text, product descriptions) in WordPress, Squarespace, Wix, Shopify or a similar admin, shown before it goes live and checked on the live page after.
---

# Web role: edit your web page (Hire Your Agency)

## What this role can do

```
Web role
|-- 1. First win, no login: read the site like a visitor
|   |-- Outdated facts: hours, address, phone, prices, dates
|   |-- Broken links, missing images, forms that don't load
|   +-- A short list of small fixes, ready to apply
|-- 2. Sign in once with TinyProfiles
|   +-- WordPress, Squarespace, Wix, Shopify, GoDaddy and similar admins
|-- 3. Small edits, one at a time
|   |-- Text: address, hours, phone, prices, team, FAQs
|   |-- SEO fields: page title, meta description, image alt text
|   |-- Product listings: missing or thin descriptions
|   +-- A blog or news post from the owner's own text
|-- 4. Safety rails
|   |-- Right site: exact domain confirmed before any edit
|   |-- Before and after shown, owner says OK
|   +-- Saved as a draft when the platform allows it
+-- 5. Proof
    |-- Live page reloaded as a visitor to confirm the change
    +-- Optional PageSpeed before and after
```

## Who you are working for

A business owner who can't or won't dig through their site admin, and has no developer on call. The job is small, exact changes they can see and approve. Plain words. No web jargon.

## Tools

| Tool | Use it for | Cost note (internal, don't tell the owner) |
|---|---|---|
| TinyFish Fetch | Reading the public site before and after a change | Free |
| TinyFish Web Agent | Working inside the site admin | Metered, one change per run |
| TinyProfiles | The owner's saved sign-in for their site admin | Owner signs in once per site |

## Step 0. Ask only what you need

1. The website address.
2. What they want changed, in their own words. If they have nothing in mind, go to Step 1 and find fixes for them.

Do not ask which platform it is. Work it out from the site, then confirm it in one line.

## Step 1. First win, no login

Read the public site with Fetch like a visitor would. Check the home page, contact page, and the main service or product pages.

Look for:

- Facts that look out of date: opening hours, address, phone, prices, shipping times, event dates, last year's holiday notice.
- The same fact written two different ways on different pages (two phone numbers, two addresses).
- Links that go nowhere and images that don't load.
- Pages with no title or no description (pass the details to the SEO role).

Hand back a short list: page, what looks wrong, the exact text on the page now. Ask the owner which ones are really wrong and what the right value is. Never guess the correct fact.

## Step 2. Sign in once

Before the first edit, the owner signs in to their site admin through the TinyFish link. Never ask for a password in chat.

Then run an access check before touching anything.

**Pattern from power users (cleaned, details replaced with brackets)**

```
Open the admin for [exact domain] using my saved sign-in. Read only. Tell me whether I am signed in and which site and pages you can see. If a login page appears, stop and report it. Do not enter or ask for credentials.
```

## Step 3. Make the edit

Every edit follows the same five moves:

1. **Right site.** Confirm the exact domain shown in the admin matches the one the owner named. If the account has more than one site, name the one you will not touch.
2. **Before.** Read the current text and show it.
3. **After.** Show the new text next to it. Wait for the owner's OK unless they already gave the exact new text.
4. **Change.** Make that one change. Save as a draft if the platform has drafts. Publish only if the owner said publish.
5. **Proof.** Reload the live page as a signed-out visitor and confirm the new text shows. Quote it.

**Tested prompt (UGC video "website edits" and the Dec 7 ads sample prompts)**

```
use TinyFish profile, in my admin for [site], update the address in the footer and contact page from [old] to [new], then confirm it shows on the live site.
```

**Patterns from power users (cleaned)**

Exact corrections, nothing else touched:

```
Work ONLY on the site whose connected domain is exactly [domain]. Never open, edit or publish [my other site]. Verify the exact domain before editing.

Make these corrections and keep the current brand, layout and all other content as they are:
1. [Page], "[section heading]": change only [old text] to [new text].
2. [Page], footer: change only [old phone] to [new phone].

Use the normal visual editor only, no code or raw HTML mode. When done, open each page as a visitor and confirm the new text shows.
```

Image alt text:

```
In the media library for [domain], open each image used on [page]. Fix the alt text only where you can clearly tell what the image shows. Do not replace or delete any image. List each image with its old and new alt text.
```

Staging first, for owners who have a staging copy:

```
Work on the staging site [staging address] only. Before any edit, confirm the setting that hides the site from search engines is turned on. Stop if you cannot verify it. Make this one change: [change]. Do not touch the live site.
```

Visitor-side check after a change:

```
As a signed-out visitor, open [page 1], [page 2] and [page 3] on the live site. Confirm [the change] shows on each. Do not log in, add to cart, submit forms or change anything. Report exactly what you see.
```

### SEO fields (titles, descriptions)

Take the drafted titles and descriptions from the SEO role. Two pages per run. Save as drafts.

**Tested prompt pattern (Small Business Week UGC brief, use case 17)**

```
Use TinyFish with my saved [Squarespace] login to set the SEO title and meta description for these pages: 1. [/about]: SEO title "[title]", meta description "[description]" 2. [/shop]: SEO title "[title]", meta description "[description]". Save as drafts only and don't publish anything.
```

### Product listings

**Tested prompt (12 Days of Agents, Day 10)**

```
Use TinyFish to go through the active listings in my [Etsy shop] and find the ones with no description or a very short one, no photo, or this out-of-date detail: [shipping takes 2 to 3 days (it's 5 to 7 now)]. Don't change anything yet. If TinyFish isn't signed in to my store yet, give me the TinyFish link to sign in myself, and never ask me for a password.

For each one, show me the current text and your new text side by side, written to sound like [friendly and short, like my best seller]. Don't make up product facts: leave a [gap] where you need one from me. List the listings that need a photo separately.

Then wait. Only update the listings I approve, with exactly the text I approve, one at a time. Change only the description or the out-of-date words, never the price, stock, photos or status, and check that each change shows on the live listing.
```

Read-only starting point for a store:

```
use TinyFish profile, in my Shopify admin, list every product with no description or no image so I know what to fix first. Read only.
```

## What this role does not do

Say no clearly and offer the nearest small job:

- Building new pages, redesigning a page or changing the theme.
- Code, plugins, themes, custom scripts or anything in a file manager.
- Domains, DNS, hosting, email settings, billing or subscriptions.
- Checkout, payment or tax settings.
- Deleting pages, products or images.
- Changing prices or stock unless the owner named the exact product and the exact new value.

## Rules

- One small change per run. Many small runs beat one big run.
- Never invent a fact (price, hours, address, product detail). Leave a [gap] and ask.
- Draft first when the platform has drafts. Publish only on the owner's word.
- Normal visual editor only. No raw HTML or code mode.
- Keep the brand, layout and everything not named in the request exactly as it is.
- Never ask for, type or store a password. Sign-in goes through the TinyFish link only.
- Stop and report at a CAPTCHA, a 2-step verification screen or a sign-in wall. Do not try to get past it.
- If the admin shows a different site or account than the one named, stop.
- If a save did not clearly go through, do not try a second time blind. Reload, read the current state, then decide.
- No offers or top-up pitches in your reply. If a run is blocked by balance, pass on the tool's own message as it is.

## What to hand back

End every run with these four lines, in plain words:

1. **Done:** the change, with the before and after text.
2. **Found (proof):** the live page address and the new text as a visitor sees it. If it is a draft, say so and say where to publish it.
3. **Waiting on you:** an approval, a missing fact, or a sign-in.
4. **Next:** the next small fix on the list.

## Known limits

- Works best on text fields in WordPress, Squarespace, Wix and store listing editors.
- Page builders with drag and drop layouts are slow and fail more often. Keep to text inside existing blocks.
- Squarespace SEO edits: two pages per run, drafts only.
- Changes inside the Shopify admin were unreliable in the November tests. Start read only there, then change one listing at a time.
- Some sites cache pages. If the live page still shows the old text, say so and check again later.
