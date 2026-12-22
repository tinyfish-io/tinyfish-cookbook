# TinySearch Next.js Starter

A chat app that searches the web and cites its sources. Built with Next.js, the [Vercel AI SDK](https://ai-sdk.dev), [TinySearch](https://docs.tinyfish.ai/tinysearch) for web search and [TinyFetch](https://docs.tinyfish.ai/tinyfetch) for reading pages.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Ftinyfish-io%2Ftinyfish-cookbook%2Ftree%2Fmain%2Ftinysearch-nextjs-starter&project-name=tinysearch-nextjs-starter&repository-name=tinysearch-nextjs-starter&env=TINYFISH_API_KEY&envDescription=API%20key%20for%20TinySearch%20and%20TinyFetch&envLink=https%3A%2F%2Fagent.tinyfish.ai%2Fapi-keys)

![The app answering a question, with the search and the page it read shown above the answer](./screenshot.png)

*Sample data, from a local test run.*

## Start a new app

```bash
npx create-next-app@latest my-app --example https://github.com/tinyfish-io/tinyfish-cookbook/tree/main/tinysearch-nextjs-starter
cd my-app
cp .env.example .env.local
```

Fill in `.env.local`:

| Variable | Needed | What it is |
|---|---|---|
| `TINYFISH_API_KEY` | Yes | One key for search and fetch, from [agent.tinyfish.ai/api-keys](https://agent.tinyfish.ai/api-keys) |
| `AI_GATEWAY_API_KEY` | Locally | Model access through [Vercel AI Gateway](https://vercel.com/docs/ai-gateway). On Vercel the deployment signs in by itself |
| `AI_MODEL` | No | Any AI Gateway model id. Default `anthropic/claude-sonnet-5.5` |

Then run `npm run dev` and open http://localhost:3000. Needs Node.js 22 or later.

## The tools

Both live in [`lib/web-tools.ts`](./lib/web-tools.ts) and work in any AI SDK app:

```ts
webSearch: tool({
  description: "Search the web. Returns ranked results with title, URL and snippet.",
  inputSchema: z.object({ query: z.string() /* , domain_type, include_domains */ }),
  execute: async (input) => {
    const { results } = await tinyfish().search.query(input);
    return { results };
  },
}),
```

TinySearch also takes country, language and date filters. See the [search reference](https://docs.tinyfish.ai/tinysearch/api/search) and add the ones you need to `inputSchema`.

## How it works

```mermaid
flowchart LR
  UI[app/page.tsx] -->|question| API[app/api/chat]
  API <-->|model calls| LLM[AI Gateway]
  API -->|webSearch| S[TinySearch]
  API -->|webFetch| F[TinyFetch]
  API -->|streamed answer and sources| UI
```

The model can take up to 8 steps per question. Change the limit, the model and the instructions in [`app/api/chat/route.ts`](./app/api/chat/route.ts).

## Before you share a deployment

The chat route has no sign-in or rate limit, so anyone with the URL can spend your model and TinyFish usage. Add both, or turn on [Vercel deployment protection](https://vercel.com/docs/deployment-protection).

## Check your changes

```bash
npm run typecheck
npm test        # no API key needed
```
