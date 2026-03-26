import Link from "next/link";
import type { Task } from "@/types/database";

interface Props {
  tasks: Task[];
}

const priorityColors: Record<string, string> = {
  high: "#ffb4ab",
  medium: "#adc6ff",
  low: "#4edea3",
};

const priorityLabels: Record<string, string> = {
  high: "Haute",
  medium: "Moyenne",
  low: "Basse",
};

export default function TodayTasksCard({ tasks }: Props) {
  const pending = tasks.filter((t) => !t.is_completed);
  const done = tasks.filter((t) => t.is_completed);

  return (
    <div
      className="rounded-2xl p-5 flex flex-col gap-4"
      style={{ background: "#201f1f", border: "1px solid #4a4455" }}
    >
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold" style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}>
          Tâches du jour
        </h3>
        <Link href="/planificateur" className="text-xs font-medium" style={{ color: "#d2bbff" }}>
          Voir tout
        </Link>
      </div>

      {tasks.length === 0 ? (
        <p className="text-sm py-4 text-center" style={{ color: "#958da1" }}>
          Aucune tâche pour aujourd&apos;hui.
        </p>
      ) : (
        <div className="flex flex-col gap-2">
          {[...pending, ...done].slice(0, 5).map((t) => (
            <div key={t.id} className="flex items-center gap-3">
              <div
                className="w-4 h-4 rounded shrink-0 border flex items-center justify-center"
                style={{
                  borderColor: t.is_completed ? "#4edea3" : "#4a4455",
                  background: t.is_completed ? "#4edea333" : "transparent",
                }}
              >
                {t.is_completed && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="#4edea3" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                )}
              </div>
              <span
                className="text-sm flex-1 truncate"
                style={{
                  color: t.is_completed ? "#958da1" : "#e5e2e1",
                  textDecoration: t.is_completed ? "line-through" : "none",
                }}
              >
                {t.title}
              </span>
              <span
                className="text-xs px-1.5 py-0.5 rounded-full"
                style={{
                  background: priorityColors[t.priority] + "22",
                  color: priorityColors[t.priority],
                }}
              >
                {priorityLabels[t.priority]}
              </span>
            </div>
          ))}
        </div>
      )}

      {done.length > 0 && (
        <p className="text-xs" style={{ color: "#958da1" }}>
          {done.length}/{tasks.length} terminée{done.length > 1 ? "s" : ""}
        </p>
      )}
    </div>
  );
}
