# Working in this project

Next.js App Router chat app on the Vercel AI SDK. The model gets two web tools.

- `lib/web-tools.ts`: `webSearch` (TinySearch) and `webFetch` (TinyFetch). Web access goes through these. Add search filters here.
- `app/api/chat/route.ts`: model, instructions, and the step limit.
- `app/page.tsx`: chat UI. Tool calls render from the typed parts `tool-webSearch` and `tool-webFetch`. If you rename a tool, rename its `case` too.

## Commands

- `npm run dev`, `npm run build`
- `npm run typecheck` and `npm test` before you finish. Tests need no API key.

## Facts to rely on

- `TINYFISH_API_KEY` covers search and fetch. It is read on the server only; never import `lib/web-tools.ts` values into a client component (types are fine).
- TinySearch parameters: https://docs.tinyfish.ai/tinysearch/api/search.md
- `recency_minutes` cannot be combined with `after_date` or `before_date`, and none of the three works with `domain_type: "research_paper"`; use `pub_year_min` and `pub_year_max` there.
- TinyFetch takes up to 10 URLs per call and reports failures per URL in `errors`.
