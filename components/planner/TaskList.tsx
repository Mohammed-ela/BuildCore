import { Trash2 } from "lucide-react";
import type { Task } from "@/types/database";

interface Props {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

const priorityConfig: Record<string, { label: string; color: string }> = {
  high: { label: "Haute", color: "#ffb4ab" },
  medium: { label: "Moyenne", color: "#adc6ff" },
  low: { label: "Basse", color: "#4edea3" },
};

export default function TaskList({ tasks, onToggle, onDelete }: Props) {
  const pending = tasks.filter((t) => !t.is_completed);
  const done = tasks.filter((t) => t.is_completed);

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12 flex flex-col items-center gap-2">
        <span className="text-2xl">✅</span>
        <p className="text-sm font-medium" style={{ color: "#e5e2e1" }}>Journée libre !</p>
        <p className="text-xs" style={{ color: "#958da1" }}>Ajoute des tâches pour organiser ta journée.</p>
      </div>
    );
  }

  const renderTask = (task: Task) => {
    const p = priorityConfig[task.priority];
    return (
      <div
        key={task.id}
        className="group flex items-center gap-3 px-4 py-3 rounded-xl transition-colors"
        style={{ background: "#201f1f", border: "1px solid #4a4455" }}
      >
        <button
          onClick={() => onToggle(task.id)}
          className="w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors"
          style={{
            borderColor: task.is_completed ? "#4edea3" : "#4a4455",
            background: task.is_completed ? "#4edea3" : "transparent",
          }}
        >
          {task.is_completed && (
            <svg width="11" height="9" viewBox="0 0 11 9" fill="none">
              <path d="M1 4.5L3.8 7.5L10 1" stroke="#003824" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          )}
        </button>

        <span
          className="flex-1 text-sm"
          style={{
            color: task.is_completed ? "#958da1" : "#e5e2e1",
            textDecoration: task.is_completed ? "line-through" : "none",
          }}
        >
          {task.title}
        </span>

        <span
          className="text-xs px-2 py-0.5 rounded-full shrink-0"
          style={{ background: p.color + "22", color: p.color }}
        >
          {p.label}
        </span>

        <button
          onClick={() => onDelete(task.id)}
          className="opacity-0 group-hover:opacity-100 transition-opacity ml-1"
          style={{ color: "#958da1" }}
        >
          <Trash2 size={13} />
        </button>
      </div>
    );
  };

  return (
    <div className="flex flex-col gap-2">
      {pending.map(renderTask)}

      {done.length > 0 && (
        <>
          <p className="text-xs mt-2 mb-1 px-1" style={{ color: "#958da1" }}>
            Terminées ({done.length})
          </p>
          {done.map(renderTask)}
        </>
      )}
    </div>
  );
}
