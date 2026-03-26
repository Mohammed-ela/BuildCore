import { useRef, KeyboardEvent } from "react";
import { Send } from "lucide-react";

interface Props {
  onSend: (content: string) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSend, disabled }: Props) {
  const ref = useRef<HTMLTextAreaElement>(null);

  function handleSend() {
    const value = ref.current?.value.trim();
    if (!value) return;
    onSend(value);
    if (ref.current) ref.current.value = "";
    if (ref.current) ref.current.style.height = "auto";
  }

  function handleKeyDown(e: KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  function handleInput() {
    if (!ref.current) return;
    ref.current.style.height = "auto";
    ref.current.style.height = `${Math.min(ref.current.scrollHeight, 120)}px`;
  }

  return (
    <div
      className="flex items-end gap-3 p-3 rounded-2xl"
      style={{ background: "#201f1f", border: "1px solid #4a4455" }}
    >
      <textarea
        ref={ref}
        rows={1}
        disabled={disabled}
        onKeyDown={handleKeyDown}
        onInput={handleInput}
        placeholder="Écris ton message… (Entrée pour envoyer)"
        className="flex-1 bg-transparent resize-none text-sm outline-none leading-relaxed placeholder-shown:text-sm"
        style={{ color: "#e5e2e1", maxHeight: "120px" }}
      />
      <button
        onClick={handleSend}
        disabled={disabled}
        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-opacity hover:opacity-80 disabled:opacity-40"
        style={{ background: "#7c3aed" }}
      >
        <Send size={15} color="#ede0ff" />
      </button>
    </div>
  );
}
