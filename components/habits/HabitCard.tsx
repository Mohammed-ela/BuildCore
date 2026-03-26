import { Check, Trash2 } from "lucide-react";
import { getDayName } from "@/lib/utils";
import type { HabitWithStreak } from "@/types/app";

interface Props {
  habit: HabitWithStreak;
  last7Days: string[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function HabitCard({ habit, last7Days, onToggle, onDelete }: Props) {
  return (
    <div
      className="rounded-2xl p-4 flex flex-col gap-3"
      style={{ background: "#201f1f", border: "1px solid #4a4455" }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className="w-3 h-3 rounded-full shrink-0"
            style={{ background: habit.color || "#7c3aed" }}
          />
          <span className="text-sm font-medium" style={{ color: "#e5e2e1" }}>
            {habit.title}
          </span>
          {habit.streak > 0 && (
            <span
              className="text-xs px-2 py-0.5 rounded-full"
              style={{ background: "#4edea322", color: "#4edea3" }}
            >
              🔥 {habit.streak}j
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onDelete(habit.id)}
            className="w-7 h-7 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ color: "#958da1" }}
            title="Supprimer"
          >
            <Trash2 size={13} />
          </button>

          <button
            onClick={() => onToggle(habit.id)}
            className="w-8 h-8 rounded-xl flex items-center justify-center transition-colors"
            style={
              habit.completedToday
                ? { background: "#4edea3", color: "#003824" }
                : { background: "#2a2a2a", border: "1px solid #4a4455", color: "#958da1" }
            }
          >
            <Check size={15} />
          </button>
        </div>
      </div>

      {habit.description && (
        <p className="text-xs" style={{ color: "#958da1" }}>
          {habit.description}
        </p>
      )}

      {/* Weekly dots */}
      <div className="flex items-center gap-1.5">
        {last7Days.map((day) => {
          const done = habit.weeklyEntries.includes(day);
          const isToday = day === last7Days[last7Days.length - 1];
          return (
            <div key={day} className="flex flex-col items-center gap-1">
              <div
                className="w-5 h-5 rounded-full transition-colors"
                style={{
                  background: done ? habit.color || "#4edea3" : "#2a2a2a",
                  border: isToday ? `2px solid ${habit.color || "#4edea3"}` : "none",
                  opacity: done ? 1 : 0.4,
                }}
              />
              <span className="text-[9px]" style={{ color: "#958da1" }}>
                {getDayName(day).slice(0, 2)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
