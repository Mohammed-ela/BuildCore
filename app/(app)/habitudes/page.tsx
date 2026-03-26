"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { useHabits } from "@/hooks/useHabits";
import HabitCard from "@/components/habits/HabitCard";
import AddHabitModal from "@/components/habits/AddHabitModal";
import { getLast7Days } from "@/lib/utils";

export default function HabitudesPage() {
  const { habits, loading, error, toggleToday, addHabit, deleteHabit } = useHabits();
  const [showModal, setShowModal] = useState(false);
  const last7Days = getLast7Days();

  const completedToday = habits.filter((h) => h.completedToday).length;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1
            className="text-xl font-bold"
            style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}
          >
            Habitudes
          </h1>
          {habits.length > 0 && (
            <p className="text-sm mt-0.5" style={{ color: "#958da1" }}>
              {completedToday}/{habits.length} complétées aujourd&apos;hui
            </p>
          )}
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-opacity hover:opacity-80"
          style={{ background: "#7c3aed", color: "#ede0ff" }}
        >
          <Plus size={16} />
          Nouvelle
        </button>
      </div>

      {error && (
        <p className="text-sm rounded-xl px-4 py-3" style={{ background: "#93000a22", color: "#ffb4ab" }}>
          {error}
        </p>
      )}

      {/* Progress bar */}
      {habits.length > 0 && (
        <div>
          <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "#2a2a2a" }}>
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                background: "#4edea3",
                width: `${Math.round((completedToday / habits.length) * 100)}%`,
              }}
            />
          </div>
        </div>
      )}

      {/* List */}
      {loading ? (
        <div className="flex flex-col gap-3">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-24 rounded-2xl animate-pulse"
              style={{ background: "#201f1f" }}
            />
          ))}
        </div>
      ) : habits.length === 0 ? (
        <div className="text-center py-16 flex flex-col items-center gap-3">
          <span className="text-3xl">🌱</span>
          <p className="text-sm font-medium" style={{ color: "#e5e2e1" }}>
            Aucune habitude pour l&apos;instant
          </p>
          <p className="text-xs" style={{ color: "#958da1" }}>
            Crée ta première habitude pour commencer à construire ta routine.
          </p>
          <button
            onClick={() => setShowModal(true)}
            className="mt-2 px-4 py-2 rounded-xl text-sm font-semibold"
            style={{ background: "#7c3aed", color: "#ede0ff" }}
          >
            Créer une habitude
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-3 group">
          {habits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              last7Days={last7Days}
              onToggle={toggleToday}
              onDelete={deleteHabit}
            />
          ))}
        </div>
      )}

      {showModal && (
        <AddHabitModal onClose={() => setShowModal(false)} onAdd={addHabit} />
      )}
    </div>
  );
}
