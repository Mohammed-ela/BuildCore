import { Flame, CheckCircle2, ListTodo } from "lucide-react";

interface Props {
  habitsCompleted: number;
  totalHabits: number;
  streak: number;
  tasksCompleted: number;
  totalTasks: number;
}

export default function StatsRow({ habitsCompleted, totalHabits, streak, tasksCompleted, totalTasks }: Props) {
  const stats = [
    {
      label: "Habitudes aujourd'hui",
      value: `${habitsCompleted}/${totalHabits}`,
      icon: CheckCircle2,
      color: "#4edea3",
      bg: "#007650",
    },
    {
      label: "Série actuelle",
      value: `${streak} jour${streak !== 1 ? "s" : ""}`,
      icon: Flame,
      color: "#d2bbff",
      bg: "#7c3aed",
    },
    {
      label: "Tâches du jour",
      value: `${tasksCompleted}/${totalTasks}`,
      icon: ListTodo,
      color: "#adc6ff",
      bg: "#0566d9",
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map(({ label, value, icon: Icon, color, bg }) => (
        <div
          key={label}
          className="rounded-xl p-4 flex flex-col gap-3"
          style={{ background: "#201f1f", border: "1px solid #4a4455" }}
        >
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: bg + "33" }}
          >
            <Icon size={16} color={color} />
          </div>
          <div>
            <p className="text-xl font-bold" style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}>
              {value}
            </p>
            <p className="text-xs mt-0.5" style={{ color: "#958da1" }}>
              {label}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
