import { simulateReadableStream } from "ai";
import { MockLanguageModelV4, MockProviderV4 } from "ai/test";
import { afterEach, beforeEach, expect, test, vi } from "vitest";
import { POST } from "@/app/api/chat/route";

const result = {
  position: 1,
  site_name: "docs.tinyfish.ai",
  title: "TinySearch Overview",
  snippet: "Search the web and get structured results via API",
  url: "https://docs.tinyfish.ai/tinysearch",
};
const usage = {
  inputTokens: { total: 1, noCache: 1, cacheRead: 0, cacheWrite: 0 },
  outputTokens: { total: 1, text: 1, reasoning: 0 },
};
const searchStep = [
  { type: "tool-call", toolCallId: "1", toolName: "webSearch", input: '{"query":"tinysearch docs"}' },
  { type: "finish", finishReason: { unified: "tool-calls", raw: undefined }, usage },
] as const;
const answerStep = [
  { type: "text-start", id: "t" },
  { type: "text-delta", id: "t", delta: "See the docs." },
  { type: "text-end", id: "t" },
  { type: "finish", finishReason: { unified: "stop", raw: undefined }, usage },
] as const;

let requests: { url: URL; headers: Headers }[];
let model: MockLanguageModelV4;

function stubApi(status: number, body: unknown) {
  vi.stubGlobal("fetch", async (url: string | URL, init: RequestInit) => {
    requests.push({ url: new URL(url), headers: new Headers(init.headers) });
    return Response.json(body, { status });
  });
}

function ask(text: string) {
  const messages = [{ id: "1", role: "user", parts: [{ type: "text", text }] }];
  return POST(new Request("http://localhost/api/chat", { method: "POST", body: JSON.stringify({ messages }) }));
}

beforeEach(() => {
  requests = [];
  let step = 0;
  model = new MockLanguageModelV4({
    doStream: async () => ({
      stream: simulateReadableStream({ chunks: [...(step++ === 0 ? searchStep : answerStep)] }),
    }),
  });
  vi.stubEnv("TINYFISH_API_KEY", "test-key");
  vi.stubEnv("AI_MODEL", "mock");
  vi.stubGlobal("AI_SDK_DEFAULT_PROVIDER", new MockProviderV4({ languageModels: { mock: model } }));
});
afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

test("searches with TinySearch, then answers from the results", async () => {
  stubApi(200, { query: "tinysearch docs", results: [result], total_results: 1, page: 0 });
  const stream = await (await ask("Where are the TinySearch docs?")).text();

  expect(requests).toHaveLength(1);
  expect(requests[0]!.url.host).toBe("api.search.tinyfish.ai");
  expect(requests[0]!.url.searchParams.get("query")).toBe("tinysearch docs");
  expect(requests[0]!.headers.get("X-API-Key")).toBe("test-key");
  expect(requests[0]!.headers.get("X-TF-Client-Name")).toBe("starter-nextjs");
  expect(JSON.stringify(model.doStreamCalls[1]!.prompt)).toContain(result.url);
  expect(stream).toContain("tool-output-available");
  expect(stream).toContain("See the docs.");
});

test("a failed search reaches the model as an error, and the chat goes on", async () => {
  stubApi(401, { error: { code: "INVALID_API_KEY", message: "Invalid API key" } });
  const stream = await (await ask("Where are the TinySearch docs?")).text();

  expect(stream).toContain("tool-output-error");
  expect(stream).toContain("See the docs.");
});

test("a follow-up after stopping a tool call keeps completed results and ignores the unfinished call", async () => {
  stubApi(200, { query: "tinysearch docs", results: [result], total_results: 1, page: 0 });
  const messages = [
    { id: "first", role: "user", parts: [{ type: "text", text: "Find the docs" }] },
    {
      id: "interrupted",
      role: "assistant",
      parts: [
        {
          type: "tool-webSearch",
          toolCallId: "completed-search",
          state: "output-available",
          input: { query: "tinysearch docs" },
          output: { results: [result] },
        },
        { type: "step-start" },
        {
          type: "tool-webFetch",
          toolCallId: "unfinished-fetch",
          state: "input-available",
          input: { urls: [result.url] },
        },
      ],
    },
    { id: "follow-up", role: "user", parts: [{ type: "text", text: "Continue searching" }] },
  ];

  const stream = await (
    await POST(new Request("http://localhost/api/chat", { method: "POST", body: JSON.stringify({ messages }) }))
  ).text();

  expect(stream).toContain("See the docs.");
  const prompt = JSON.stringify(model.doStreamCalls[0]!.prompt);
  expect(prompt).toContain("completed-search");
  expect(prompt).not.toContain("unfinished-fetch");
  expect(prompt).toContain("Continue searching");
});
