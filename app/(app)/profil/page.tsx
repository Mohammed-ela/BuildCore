"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { User, Target, Plus, Trash2 } from "lucide-react";
import type { Goal } from "@/types/database";

export default function ProfilPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [goals, setGoals] = useState<Goal[]>([]);
  const [newGoal, setNewGoal] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) return;

      setEmail(user.email ?? "");

      const { data: profile } = await supabase.from("profiles").select("full_name").eq("id", user.id).single();
      setFullName(profile?.full_name ?? "");

      const { data: goalsData } = await supabase.from("goals").select("*").eq("user_id", user.id).eq("is_active", true);
      setGoals(goalsData ?? []);
    }
    load();
  }, []);

  async function saveProfile() {
    setSaving(true);
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    await supabase.from("profiles").update({ full_name: fullName, updated_at: new Date().toISOString() }).eq("id", user.id);
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  async function addGoal() {
    if (!newGoal.trim()) return;
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const { data } = await supabase
      .from("goals")
      .insert({ title: newGoal.trim(), user_id: user.id })
      .select()
      .single();
    if (data) setGoals((prev) => [...prev, data]);
    setNewGoal("");
  }

  async function removeGoal(id: string) {
    const supabase = createClient();
    await supabase.from("goals").update({ is_active: false }).eq("id", id);
    setGoals((prev) => prev.filter((g) => g.id !== id));
  }

  return (
    <div className="max-w-xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
      <h1 className="text-xl font-bold" style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}>
        Profil
      </h1>

      {/* Profile info */}
      <div className="rounded-2xl p-5 flex flex-col gap-4" style={{ background: "#201f1f", border: "1px solid #4a4455" }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "#7c3aed33" }}>
            <User size={18} color="#d2bbff" />
          </div>
          <h2 className="text-sm font-semibold" style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}>
            Informations
          </h2>
        </div>

        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium" style={{ color: "#ccc3d8" }}>Prénom</label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="rounded-lg px-3 py-2.5 text-sm outline-none"
              style={{ background: "#2a2a2a", border: "1px solid #4a4455", color: "#e5e2e1" }}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-medium" style={{ color: "#ccc3d8" }}>Email</label>
            <input
              type="email"
              value={email}
              disabled
              className="rounded-lg px-3 py-2.5 text-sm outline-none opacity-50 cursor-not-allowed"
              style={{ background: "#2a2a2a", border: "1px solid #4a4455", color: "#e5e2e1" }}
            />
          </div>

          <button
            onClick={saveProfile}
            disabled={saving}
            className="self-start px-4 py-2 rounded-xl text-sm font-semibold transition-opacity disabled:opacity-60"
            style={{ background: saved ? "#007650" : "#7c3aed", color: saved ? "#4edea3" : "#ede0ff" }}
          >
            {saving ? "Sauvegarde…" : saved ? "Sauvegardé ✓" : "Sauvegarder"}
          </button>
        </div>
      </div>

      {/* Goals */}
      <div className="rounded-2xl p-5 flex flex-col gap-4" style={{ background: "#201f1f", border: "1px solid #4a4455" }}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full flex items-center justify-center" style={{ background: "#4edea333" }}>
            <Target size={18} color="#4edea3" />
          </div>
          <h2 className="text-sm font-semibold" style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}>
            Objectifs
          </h2>
        </div>

        <div className="flex flex-col gap-2">
          {goals.map((g) => (
            <div
              key={g.id}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
              style={{ background: "#2a2a2a" }}
            >
              <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: "#4edea3" }} />
              <span className="flex-1 text-sm" style={{ color: "#e5e2e1" }}>{g.title}</span>
              <button onClick={() => removeGoal(g.id)} style={{ color: "#958da1" }}>
                <Trash2 size={13} />
              </button>
            </div>
          ))}

          <div className="flex gap-2 mt-1">
            <input
              type="text"
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addGoal()}
              placeholder="Nouvel objectif…"
              className="flex-1 rounded-xl px-3 py-2.5 text-sm outline-none"
              style={{ background: "#2a2a2a", border: "1px solid #4a4455", color: "#e5e2e1" }}
            />
            <button
              onClick={addGoal}
              disabled={!newGoal.trim()}
              className="px-3 rounded-xl disabled:opacity-40"
              style={{ background: "#7c3aed", color: "#ede0ff" }}
            >
              <Plus size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
