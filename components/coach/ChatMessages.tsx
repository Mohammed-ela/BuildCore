import { useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import type { Message } from "@/hooks/useChat";

interface Props {
  messages: Message[];
  loading: boolean;
}

export default function ChatMessages({ messages, loading }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  if (messages.length === 0 && !loading) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center gap-3 py-16">
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl"
          style={{ background: "#7c3aed22" }}
        >
          🧠
        </div>
        <p className="text-sm font-medium" style={{ color: "#e5e2e1" }}>
          BuildCore Coach est prêt
        </p>
        <p className="text-xs text-center max-w-xs" style={{ color: "#958da1" }}>
          Pose une question, demande un plan de journée, ou choisis une suggestion ci-dessous.
        </p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-4">
      {messages.map((msg) => (
        <div
          key={msg.id}
          className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
        >
          {msg.role === "assistant" && (
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center mr-2.5 shrink-0 mt-0.5 text-sm"
              style={{ background: "#7c3aed" }}
            >
              ⚡
            </div>
          )}
          <div
            className="max-w-[82%] rounded-2xl px-4 py-3 text-sm leading-relaxed"
            style={
              msg.role === "user"
                ? { background: "#7c3aed", color: "#ede0ff" }
                : { background: "#201f1f", color: "#e5e2e1", border: "1px solid #4a4455" }
            }
          >
            {msg.role === "user" ? (
              <span className="whitespace-pre-wrap">{msg.content}</span>
            ) : (
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h1: ({ children }) => (
                    <h1 className="text-base font-bold mb-2 mt-3 first:mt-0" style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}>{children}</h1>
                  ),
                  h2: ({ children }) => (
                    <h2 className="text-sm font-bold mb-2 mt-3 first:mt-0" style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}>{children}</h2>
                  ),
                  h3: ({ children }) => (
                    <h3 className="text-sm font-semibold mb-1.5 mt-2.5 first:mt-0" style={{ fontFamily: "Manrope, sans-serif", color: "#d2bbff" }}>{children}</h3>
                  ),
                  h4: ({ children }) => (
                    <h4 className="text-sm font-semibold mb-1 mt-2 first:mt-0" style={{ color: "#ccc3d8" }}>{children}</h4>
                  ),
                  p: ({ children }) => (
                    <p className="mb-2 last:mb-0 leading-relaxed">{children}</p>
                  ),
                  ul: ({ children }) => (
                    <ul className="mb-2 flex flex-col gap-1 pl-1">{children}</ul>
                  ),
                  ol: ({ children }) => (
                    <ol className="mb-2 flex flex-col gap-1 pl-1 list-decimal list-inside">{children}</ol>
                  ),
                  li: ({ children, ...props }) => {
                    // ordered list items keep their number; unordered get a violet dot
                    const isOrdered = (props as { ordered?: boolean }).ordered;
                    if (isOrdered) {
                      return <li className="text-sm leading-relaxed ml-4">{children}</li>;
                    }
                    return (
                      <li className="flex gap-2 text-sm leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "#7c3aed" }} />
                        <span>{children}</span>
                      </li>
                    );
                  },
                  strong: ({ children }) => (
                    <strong className="font-semibold" style={{ color: "#e5e2e1" }}>{children}</strong>
                  ),
                  em: ({ children }) => (
                    <em className="italic" style={{ color: "#ccc3d8" }}>{children}</em>
                  ),
                  hr: () => (
                    <hr className="my-3" style={{ borderColor: "#4a4455" }} />
                  ),
                  code: ({ children }) => (
                    <code
                      className="px-1.5 py-0.5 rounded text-xs font-mono"
                      style={{ background: "#2a2a2a", color: "#4edea3" }}
                    >
                      {children}
                    </code>
                  ),
                  blockquote: ({ children }) => (
                    <blockquote
                      className="pl-3 my-2 text-sm italic"
                      style={{ borderLeft: "2px solid #7c3aed", color: "#ccc3d8" }}
                    >
                      {children}
                    </blockquote>
                  ),
                }}
              >
                {msg.content}
              </ReactMarkdown>
            )}
          </div>
        </div>
      ))}

      {loading && (
        <div className="flex justify-start">
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center mr-2.5 shrink-0 text-sm"
            style={{ background: "#7c3aed" }}
          >
            ⚡
          </div>
          <div
            className="rounded-2xl px-4 py-3"
            style={{ background: "#201f1f", border: "1px solid #4a4455" }}
          >
            <div className="flex gap-1.5 items-center h-5">
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full animate-bounce"
                  style={{ background: "#7c3aed", animationDelay: `${i * 0.15}s` }}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
