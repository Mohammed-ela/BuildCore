import { Flame, CheckCircle2, TrendingUp } from "lucide-react";

interface Props {
  weeklyHabitsCompleted: number;
  weeklyHabitsTotal: number;
  currentStreak: number;
  weeklyTasksCompleted: number;
}

export default function StatCards({ weeklyHabitsCompleted, weeklyHabitsTotal, currentStreak, weeklyTasksCompleted }: Props) {
  const rate = weeklyHabitsTotal > 0 ? Math.round((weeklyHabitsCompleted / weeklyHabitsTotal) * 100) : 0;

  const stats = [
    {
      label: "Taux de complétion",
      value: `${rate}%`,
      sub: "habitudes cette semaine",
      icon: TrendingUp,
      color: "#d2bbff",
      bg: "#7c3aed",
    },
    {
      label: "Série actuelle",
      value: `${currentStreak}j`,
      sub: "jours consécutifs",
      icon: Flame,
      color: "#4edea3",
      bg: "#007650",
    },
    {
      label: "Tâches terminées",
      value: weeklyTasksCompleted.toString(),
      sub: "cette semaine",
      icon: CheckCircle2,
      color: "#adc6ff",
      bg: "#0566d9",
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map(({ label, value, sub, icon: Icon, color, bg }) => (
        <div
          key={label}
          className="rounded-2xl p-4 flex flex-col gap-3"
          style={{ background: "#201f1f", border: "1px solid #4a4455" }}
        >
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: bg + "33" }}
          >
            <Icon size={17} color={color} />
          </div>
          <div>
            <p className="text-2xl font-bold" style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}>
              {value}
            </p>
            <p className="text-xs mt-0.5 font-medium" style={{ color: "#ccc3d8" }}>{label}</p>
            <p className="text-xs" style={{ color: "#958da1" }}>{sub}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
