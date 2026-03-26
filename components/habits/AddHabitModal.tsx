"use client";

import { useState } from "react";
import { X } from "lucide-react";

const COLORS = ["#7c3aed", "#4edea3", "#adc6ff", "#0566d9", "#ffb4ab", "#d2bbff", "#007650"];

interface Props {
  onClose: () => void;
  onAdd: (data: { title: string; description?: string; color: string }) => Promise<void>;
}

export default function AddHabitModal({ onClose, onAdd }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [color, setColor] = useState(COLORS[0]);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    await onAdd({ title: title.trim(), description: description.trim() || undefined, color });
    setLoading(false);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "#00000080" }}>
      <div
        className="w-full max-w-sm rounded-2xl p-6 flex flex-col gap-5"
        style={{ background: "#201f1f", border: "1px solid #4a4455" }}
      >
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold" style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}>
            Nouvelle habitude
          </h2>
          <button onClick={onClose} style={{ color: "#958da1" }}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium" style={{ color: "#ccc3d8" }}>Nom</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              placeholder="ex : Méditation"
              className="rounded-lg px-3 py-2.5 text-sm outline-none"
              style={{ background: "#2a2a2a", border: "1px solid #4a4455", color: "#e5e2e1" }}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium" style={{ color: "#ccc3d8" }}>Description (optionnel)</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="ex : 10 minutes le matin"
              className="rounded-lg px-3 py-2.5 text-sm outline-none"
              style={{ background: "#2a2a2a", border: "1px solid #4a4455", color: "#e5e2e1" }}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xs font-medium" style={{ color: "#ccc3d8" }}>Couleur</label>
            <div className="flex gap-2 flex-wrap">
              {COLORS.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className="w-7 h-7 rounded-full transition-transform hover:scale-110"
                  style={{
                    background: c,
                    outline: color === c ? `3px solid ${c}` : "none",
                    outlineOffset: "2px",
                  }}
                />
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={loading || !title.trim()}
            className="rounded-xl py-2.5 text-sm font-semibold transition-opacity disabled:opacity-50 mt-1"
            style={{ background: "#7c3aed", color: "#ede0ff" }}
          >
            {loading ? "Ajout…" : "Ajouter l'habitude"}
          </button>
        </form>
      </div>
    </div>
  );
}
