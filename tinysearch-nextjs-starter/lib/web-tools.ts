import { TinyFish } from "@tiny-fish/sdk";
import { tool, type InferUITools, type UIMessage } from "ai";
import { z } from "zod";

// Sent as X-TF-Client-Name, so TinyFish can tell which starter a call came from.
process.env.TF_CLIENT_NAME ??= "starter-nextjs";

const MAX_PAGE_CHARACTERS = 20_000;

/** Created on first use, so the app builds without a key. Reads TINYFISH_API_KEY. */
let client: TinyFish | undefined;
const tinyfish = () => (client ??= new TinyFish({ timeout: 60_000 }));

export const webTools = {
  webSearch: tool({
    description: "Search the web. Returns ranked results with title, URL and snippet.",
    inputSchema: z.object({
      query: z.string().min(1).max(2000).describe("What to search for"),
      domain_type: z
        .enum(["web", "news", "research_paper"])
        .optional()
        .describe("web (default), news for news articles, research_paper for academic papers"),
      include_domains: z
        .string()
        .optional()
        .describe("Comma-separated domains to restrict results to, e.g. github.com,arxiv.org"),
    }),
    execute: async (input) => {
      const { results } = await tinyfish().search.query(input);
      return { results };
    },
  }),

  webFetch: tool({
    description: "Read web pages as Markdown. Pass up to 5 URLs, usually from webSearch results.",
    inputSchema: z.object({ urls: z.array(z.url()).min(1).max(5) }),
    execute: async ({ urls }) => {
      const { results, errors } = await tinyfish().fetch.getContents({ urls, format: "markdown" });
      return {
        pages: results.map((page) => ({
          url: page.final_url ?? page.url,
          title: page.title,
          text: typeof page.text === "string" ? page.text.slice(0, MAX_PAGE_CHARACTERS) : "",
        })),
        errors,
      };
    },
  }),
};

export type ChatMessage = UIMessage<never, never, InferUITools<typeof webTools>>;
