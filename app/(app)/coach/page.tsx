"use client";

import ChatMessages from "@/components/coach/ChatMessages";
import ChatInput from "@/components/coach/ChatInput";
import QuickPrompts from "@/components/coach/QuickPrompts";
import { useChat } from "@/hooks/useChat";

export default function CoachPage() {
  const { messages, loading, error, send } = useChat();

  return (
    <div className="flex flex-col h-full max-w-3xl mx-auto px-4 sm:px-6 py-6 gap-4">
      <div>
        <h1
          className="text-xl font-bold"
          style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}
        >
          Coach IA
        </h1>
        <p className="text-sm mt-0.5" style={{ color: "#958da1" }}>
          Pose une question ou demande conseil sur ta discipline, nutrition ou entraînement.
        </p>
      </div>

      {/* Chat area */}
      <div
        className="flex-1 rounded-2xl flex flex-col overflow-hidden min-h-0"
        style={{ background: "#131313", border: "1px solid #4a4455" }}
      >
        <ChatMessages messages={messages} loading={loading} />

        <div className="px-4 pb-4 pt-3 flex flex-col gap-3 border-t" style={{ borderColor: "#4a4455" }}>
          {messages.length === 0 && (
            <QuickPrompts onSelect={send} disabled={loading} />
          )}

          {error && (
            <p className="text-xs px-3 py-2 rounded-lg" style={{ background: "#93000a22", color: "#ffb4ab" }}>
              {error}
            </p>
          )}

          <ChatInput onSend={send} disabled={loading} />
        </div>
      </div>
    </div>
  );
}
