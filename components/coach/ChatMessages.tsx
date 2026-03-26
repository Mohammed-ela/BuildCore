import { useEffect, useRef } from "react";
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
            className="max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap"
            style={
              msg.role === "user"
                ? { background: "#7c3aed", color: "#ede0ff" }
                : { background: "#201f1f", color: "#e5e2e1", border: "1px solid #4a4455" }
            }
          >
            {msg.content}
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
