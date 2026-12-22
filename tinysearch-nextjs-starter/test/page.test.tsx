import { renderToStaticMarkup } from "react-dom/server";
import { expect, test, vi } from "vitest";
import Page from "@/app/page";
import type { ChatMessage } from "@/lib/web-tools";

const chat = vi.hoisted(() => ({ messages: [] as ChatMessage[] }));
vi.mock("@ai-sdk/react", () => ({
  useChat: () => ({ messages: chat.messages, status: "ready" }),
}));

const urls = ["https://example.com/ok", "https://example.com/missing"];

function renderFetch(part: Extract<ChatMessage["parts"][number], { type: "tool-webFetch" }>) {
  chat.messages = [{ id: "assistant", role: "assistant", parts: [part] }];
  return renderToStaticMarkup(<Page />);
}

test("shows successful pages and individual failures in a partial fetch", () => {
  const html = renderFetch({
    type: "tool-webFetch",
    toolCallId: "partial",
    state: "output-available",
    input: { urls },
    output: {
      pages: [{ url: urls[0]!, title: "Example page", text: "Page content" }],
      errors: [{ url: urls[1]!, error: "not_found" }],
    },
  });

  expect(html).toContain("Read 1 page (1 failed)");
  expect(html).toContain("Example page");
  expect(html).toContain(urls[1]);
  expect(html).toContain("not_found");
});

test("does not claim pages were read before the fetch returns", () => {
  const html = renderFetch({
    type: "tool-webFetch",
    toolCallId: "pending",
    state: "input-available",
    input: { urls },
  });

  expect(html).toContain("Requested 2 pages");
  expect(html).not.toContain("Read 2 pages");
});

test("shows zero pages read when every requested URL fails", () => {
  const html = renderFetch({
    type: "tool-webFetch",
    toolCallId: "failed",
    state: "output-available",
    input: { urls },
    output: { pages: [], errors: urls.map((url) => ({ url, error: "not_found" })) },
  });

  expect(html).toContain("Read 0 pages (2 failed)");
  expect(html).toContain(urls[0]);
  expect(html).toContain(urls[1]);
});

test("shows both sources after a successful fetch", () => {
  const html = renderFetch({
    type: "tool-webFetch",
    toolCallId: "success",
    state: "output-available",
    input: { urls },
    output: {
      pages: urls.map((url) => ({ url, title: url, text: "Page content" })),
      errors: [],
    },
  });

  expect(html).toContain("Read 2 pages");
  expect(html).toContain(`href="${urls[0]}"`);
  expect(html).toContain(`href="${urls[1]}"`);
  expect(html).not.toContain("failed");
});
