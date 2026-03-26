"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import type { TaskPriority } from "@/types/database";

interface Props {
  onAdd: (data: { title: string; priority: TaskPriority }) => Promise<void>;
}

const priorities: { value: TaskPriority; label: string; color: string }[] = [
  { value: "high", label: "Haute", color: "#ffb4ab" },
  { value: "medium", label: "Moyenne", color: "#adc6ff" },
  { value: "low", label: "Basse", color: "#4edea3" },
];

export default function AddTaskForm({ onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<TaskPriority>("medium");
  const [loading, setLoading] = useState(false);
  const [open, setOpen] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    await onAdd({ title: title.trim(), priority });
    setTitle("");
    setPriority("medium");
    setLoading(false);
    setOpen(false);
  }

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm w-full transition-colors"
        style={{ background: "#201f1f", border: "1px dashed #4a4455", color: "#958da1" }}
      >
        <Plus size={15} />
        Ajouter une tâche
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-xl p-4 flex flex-col gap-3"
      style={{ background: "#201f1f", border: "1px solid #7c3aed44" }}
    >
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        autoFocus
        placeholder="Nom de la tâche…"
        className="bg-transparent text-sm outline-none"
        style={{ color: "#e5e2e1" }}
      />

      <div className="flex items-center gap-2 flex-wrap">
        {priorities.map((p) => (
          <button
            key={p.value}
            type="button"
            onClick={() => setPriority(p.value)}
            className="px-2.5 py-1 rounded-full text-xs font-medium transition-opacity"
            style={{
              background: priority === p.value ? p.color + "33" : "#2a2a2a",
              color: priority === p.value ? p.color : "#958da1",
              border: `1px solid ${priority === p.value ? p.color + "55" : "#4a4455"}`,
            }}
          >
            {p.label}
          </button>
        ))}

        <div className="ml-auto flex gap-2">
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="px-3 py-1.5 rounded-lg text-xs"
            style={{ color: "#958da1" }}
          >
            Annuler
          </button>
          <button
            type="submit"
            disabled={loading || !title.trim()}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold disabled:opacity-50"
            style={{ background: "#7c3aed", color: "#ede0ff" }}
          >
            {loading ? "…" : "Ajouter"}
          </button>
        </div>
      </div>
    </form>
  );
}
