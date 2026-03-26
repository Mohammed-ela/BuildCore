import { NextRequest, NextResponse } from "next/server";
import { chat, type MistralMessage } from "@/lib/ai/mistral";
import { BUILDCORE_SYSTEM_PROMPT, buildChatContext } from "@/lib/ai/prompts";
import { createClient } from "@/lib/supabase/server";

export async function POST(req: NextRequest) {
  try {
    const { messages, sessionId } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "messages requis" }, { status: 400 });
    }

    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Non authentifié" }, { status: 401 });
    }

    // Rate limiting — max 10 user messages per day
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    const { count } = await supabase
      .from("chat_messages")
      .select("id", { count: "exact", head: true })
      .eq("user_id", user.id)
      .eq("role", "user")
      .gte("created_at", startOfDay.toISOString());

    if ((count ?? 0) >= 10) {
      return NextResponse.json(
        { error: "Limite atteinte", detail: "Tu as atteint la limite de 10 messages par jour. Reviens demain !" },
        { status: 429 }
      );
    }

    // Fetch user profile for context
    const { data: profile } = await supabase
      .from("profiles")
      .select("full_name")
      .eq("id", user.id)
      .single();

    const systemMessages: MistralMessage[] = [
      { role: "system", content: BUILDCORE_SYSTEM_PROMPT },
      { role: "system", content: buildChatContext(profile?.full_name ?? undefined) },
    ];

    const response = await chat([...systemMessages, ...messages]);

    // Persist messages if session provided
    if (sessionId) {
      const lastUserMessage = [...messages].reverse().find((m: MistralMessage) => m.role === "user");
      if (lastUserMessage) {
        await supabase.from("chat_messages").insert([
          { session_id: sessionId, user_id: user.id, role: "user", content: lastUserMessage.content },
          { session_id: sessionId, user_id: user.id, role: "assistant", content: response.content },
        ]);
        await supabase
          .from("chat_sessions")
          .update({ updated_at: new Date().toISOString() })
          .eq("id", sessionId);
      }
    }

    return NextResponse.json({ content: response.content });
  } catch (err) {
    console.error("[chat/route]", err);
    return NextResponse.json({ error: "Erreur interne" }, { status: 500 });
  }
}
