"use client";

import { useState, useCallback, useRef } from "react";
import { createClient } from "@/lib/supabase/client";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Session is created lazily on first message
  const sessionIdRef = useRef<string | null>(null);

  async function ensureSession(): Promise<string | null> {
    if (sessionIdRef.current) return sessionIdRef.current;

    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return null;

    const { data } = await supabase
      .from("chat_sessions")
      .insert({ user_id: user.id })
      .select("id")
      .single();

    if (data) {
      sessionIdRef.current = data.id;
      return data.id;
    }
    return null;
  }

  const send = useCallback(
    async (content: string) => {
      if (!content.trim() || loading) return;

      const userMsg: Message = { id: crypto.randomUUID(), role: "user", content };
      setMessages((prev) => [...prev, userMsg]);
      setLoading(true);
      setError(null);

      try {
        const sessionId = await ensureSession();

        const apiMessages = [...messages, userMsg].map(({ role, content }) => ({
          role,
          content,
        }));

        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ messages: apiMessages, sessionId }),
        });

        if (res.status === 429) {
          const data = await res.json();
          throw new Error(data.detail ?? "Limite de messages atteinte.");
        }

        if (!res.ok) throw new Error("Erreur serveur");

        const data = await res.json();
        setMessages((prev) => [
          ...prev,
          { id: crypto.randomUUID(), role: "assistant", content: data.content },
        ]);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Impossible de contacter le coach. Réessaie.");
      } finally {
        setLoading(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [messages, loading]
  );

  return { messages, loading, error, send };
}
