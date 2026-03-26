import type { Habit } from "@/types/database";

interface Entry {
  habit_id: string;
  completed_at: string;
}

interface Props {
  habits: Habit[];
  entries: Entry[];
  today: string;
}

export default function HabitProgressCard({ habits, entries, today }: Props) {
  const completedIds = new Set(
    entries.filter((e) => e.completed_at === today).map((e) => e.habit_id)
  );

  const completed = habits.filter((h) => completedIds.has(h.id)).length;
  const pct = habits.length > 0 ? Math.round((completed / habits.length) * 100) : 0;

  const circumference = 2 * Math.PI * 36;
  const offset = circumference - (pct / 100) * circumference;

  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-4"
      style={{ background: "#201f1f", border: "1px solid #4a4455" }}
    >
      <h3 className="text-sm font-semibold" style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}>
        Habitudes du jour
      </h3>

      {habits.length === 0 ? (
        <p className="text-sm py-4 text-center" style={{ color: "#958da1" }}>
          Aucune habitude active.
        </p>
      ) : (
        <div className="flex items-center gap-5">
          {/* Ring */}
          <div className="relative shrink-0">
            <svg width="84" height="84" viewBox="0 0 84 84">
              <circle cx="42" cy="42" r="36" fill="none" stroke="#4a4455" strokeWidth="6" />
              <circle
                cx="42" cy="42" r="36"
                fill="none"
                stroke="#4edea3"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={offset}
                transform="rotate(-90 42 42)"
                style={{ transition: "stroke-dashoffset 0.5s ease" }}
              />
            </svg>
            <span
              className="absolute inset-0 flex items-center justify-center text-base font-bold"
              style={{ fontFamily: "Manrope, sans-serif", color: "#4edea3" }}
            >
              {pct}%
            </span>
          </div>

          {/* List preview */}
          <div className="flex-1 flex flex-col gap-1.5 min-w-0">
            {habits.slice(0, 4).map((h) => (
              <div key={h.id} className="flex items-center gap-2">
                <div
                  className="w-2 h-2 rounded-full shrink-0"
                  style={{ background: completedIds.has(h.id) ? "#4edea3" : "#4a4455" }}
                />
                <span
                  className="text-sm truncate"
                  style={{ color: completedIds.has(h.id) ? "#e5e2e1" : "#958da1" }}
                >
                  {h.title}
                </span>
              </div>
            ))}
            {habits.length > 4 && (
              <span className="text-xs" style={{ color: "#958da1" }}>
                +{habits.length - 4} autres
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
