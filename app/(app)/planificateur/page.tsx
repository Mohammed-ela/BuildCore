"use client";

import { formatDate } from "@/lib/utils";
import { useTasks } from "@/hooks/useTasks";
import TaskList from "@/components/planner/TaskList";
import AddTaskForm from "@/components/planner/AddTaskForm";

export default function PlanificateurPage() {
  const { tasks, loading, error, addTask, toggleTask, deleteTask } = useTasks();

  const completed = tasks.filter((t) => t.is_completed).length;
  const pct = tasks.length > 0 ? Math.round((completed / tasks.length) * 100) : 0;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
      <div>
        <h1
          className="text-xl font-bold"
          style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}
        >
          Planificateur
        </h1>
        <p className="text-sm mt-0.5 capitalize" style={{ color: "#958da1" }}>
          {formatDate(new Date())}
        </p>
      </div>

      {error && (
        <p className="text-sm rounded-xl px-4 py-3" style={{ background: "#93000a22", color: "#ffb4ab" }}>
          {error}
        </p>
      )}

      {/* Day progress */}
      {tasks.length > 0 && (
        <div
          className="rounded-2xl p-4 flex items-center gap-4"
          style={{ background: "#201f1f", border: "1px solid #4a4455" }}
        >
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-medium" style={{ color: "#ccc3d8" }}>
                Avancement du jour
              </span>
              <span className="text-xs font-bold" style={{ color: "#4edea3" }}>
                {pct}%
              </span>
            </div>
            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "#2a2a2a" }}>
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{ background: "#4edea3", width: `${pct}%` }}
              />
            </div>
          </div>
          <div className="text-right">
            <p className="text-xl font-bold" style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}>
              {completed}/{tasks.length}
            </p>
            <p className="text-xs" style={{ color: "#958da1" }}>tâches</p>
          </div>
        </div>
      )}

      {/* Tasks */}
      {loading ? (
        <div className="flex flex-col gap-2">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-12 rounded-xl animate-pulse" style={{ background: "#201f1f" }} />
          ))}
        </div>
      ) : (
        <TaskList tasks={tasks} onToggle={toggleTask} onDelete={deleteTask} />
      )}

      <AddTaskForm onAdd={addTask} />
    </div>
  );
}
