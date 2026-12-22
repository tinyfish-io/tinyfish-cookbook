"use client";

import { useChat } from "@ai-sdk/react";
import { useState } from "react";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { ChatMessage } from "@/lib/web-tools";

const EXAMPLES = [
  "What changed in the latest Next.js release?",
  "Find recent papers on agent memory and summarize two",
  "Compare Postgres and SQLite for a small web app",
];

export default function Page() {
  const [input, setInput] = useState("");
  const { messages, sendMessage, status, stop, error, regenerate } = useChat<ChatMessage>();
  const busy = status === "submitted" || status === "streaming";

  function ask(text: string) {
    if (!text.trim() || busy) return;
    sendMessage({ text });
    setInput("");
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col px-4">
      <div className="flex-1 py-12" aria-live="polite">
        {messages.length === 0 ? (
          <section className="pt-[18vh]">
            <h1 className="text-3xl font-semibold tracking-tight">Ask the web</h1>
            <p className="mt-2 text-neutral-600 dark:text-neutral-400">
              Answers come from web pages, with a link to each source.
            </p>
            <ul className="mt-8 space-y-2">
              {EXAMPLES.map((example) => (
                <li key={example}>
                  <button
                    type="button"
                    onClick={() => ask(example)}
                    className="w-full rounded-lg border border-neutral-200 px-4 py-3 text-left hover:border-orange-500 focus-visible:outline-2 focus-visible:outline-orange-500 dark:border-neutral-800"
                  >
                    {example}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ) : (
          <ol className="space-y-8">
            {messages.map((message) => (
              <li key={message.id}>
                <Message message={message} />
              </li>
            ))}
          </ol>
        )}
        {status === "submitted" && <p className="mt-8 text-sm text-neutral-500">Thinking…</p>}
        {error && (
          <div role="alert" className="mt-8 rounded-lg border border-red-300 p-4 text-sm dark:border-red-900">
            <p>{error.message}</p>
            <button type="button" onClick={() => regenerate()} className="mt-2 font-medium underline">
              Try again
            </button>
          </div>
        )}
      </div>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          ask(input);
        }}
        className="sticky bottom-0 flex gap-2 bg-white py-4 dark:bg-neutral-950"
      >
        <input
          aria-label="Your question"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask a question"
          className="min-w-0 flex-1 rounded-lg border border-neutral-300 bg-transparent px-4 py-3 text-base focus-visible:outline-2 focus-visible:outline-orange-500 dark:border-neutral-700"
        />
        <button
          type={busy ? "button" : "submit"}
          onClick={busy ? () => stop() : undefined}
          className="rounded-lg bg-neutral-900 px-5 font-medium text-white hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-300"
        >
          {busy ? "Stop" : "Ask"}
        </button>
      </form>
    </main>
  );
}

function Message({ message }: { message: ChatMessage }) {
  if (message.role === "user") {
    const text = message.parts.map((part) => (part.type === "text" ? part.text : "")).join("");
    return <h2 className="text-xl font-semibold tracking-tight">{text}</h2>;
  }

  return (
    <div className="space-y-4">
      {message.parts.map((part, index) => {
        switch (part.type) {
          case "text":
            return (
              <div key={index} className="answer">
                <Markdown remarkPlugins={[remarkGfm]}>{part.text}</Markdown>
              </div>
            );
          case "tool-webSearch":
            return (
              <Step key={part.toolCallId} label={`Searched “${part.input?.query ?? "…"}”`} error={part.errorText}>
                {part.output?.results.map((result) => (
                  <Source key={result.url} url={result.url} title={result.title} />
                ))}
              </Step>
            );
          case "tool-webFetch": {
            const count = part.output?.pages.length ?? part.input?.urls?.length ?? 0;
            const failed = part.output?.errors.length ?? 0;
            const label = `${part.output ? "Read" : "Requested"} ${count} ${count === 1 ? "page" : "pages"}`;
            return (
              <Step
                key={part.toolCallId}
                label={`${label}${failed ? ` (${failed} failed)` : ""}`}
                error={part.errorText}
              >
                {part.output?.pages.map((page) => (
                  <Source key={page.url} url={page.url} title={page.title ?? page.url} />
                ))}
                {part.output?.errors.map((failure, index) => (
                  <li key={`failed-${failure.url}-${index}`} className="break-all text-red-700 dark:text-red-400">
                    Failed: {failure.url} ({failure.error})
                  </li>
                ))}
              </Step>
            );
          }
          default:
            return null;
        }
      })}
    </div>
  );
}

function Step({ label, error, children }: { label: string; error?: string; children?: React.ReactNode }) {
  return (
    <details className="rounded-lg border border-neutral-200 px-4 py-2 text-sm dark:border-neutral-800">
      <summary className="cursor-pointer text-neutral-600 dark:text-neutral-400">
        {label}
        {error && " (failed)"}
      </summary>
      {error ? <p className="py-2">{error}</p> : <ul className="space-y-1 py-2">{children}</ul>}
    </details>
  );
}

function Source({ url, title }: { url: string; title: string }) {
  return (
    <li className="truncate">
      <a href={url} target="_blank" rel="noreferrer" className="hover:underline">
        {title} <span className="text-neutral-500">{URL.canParse(url) ? new URL(url).hostname : url}</span>
      </a>
    </li>
  );
}
