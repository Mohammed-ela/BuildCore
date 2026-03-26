import { createClient } from "@/lib/supabase/server";
import { getLast7Days, getDayName, toISODate } from "@/lib/utils";
import StatCards from "@/components/progress/StatCards";
import WeeklyChart from "@/components/progress/WeeklyChart";
import MonthlyChart from "@/components/progress/MonthlyChart";

export default async function ProgresPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const today = toISODate(new Date());
  const last7 = getLast7Days();

  // Last 28 days for monthly view
  const last28Days: string[] = [];
  for (let i = 27; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    last28Days.push(toISODate(d));
  }

  const [habitsRes, entriesRes, tasksRes] = await Promise.all([
    supabase.from("habits").select("id").eq("user_id", user.id).eq("is_active", true),
    supabase.from("habit_entries").select("habit_id, completed_at").eq("user_id", user.id).gte("completed_at", last28Days[0]),
    supabase.from("tasks").select("is_completed, completed_at, due_date").eq("user_id", user.id).gte("due_date", last7[0]),
  ]);

  const habits = habitsRes.data ?? [];
  const entries = entriesRes.data ?? [];
  const tasks = tasksRes.data ?? [];

  const totalHabits = habits.length;

  // Weekly bar chart data
  const weeklyData = last7.map((day) => {
    const completed = new Set(entries.filter((e) => e.completed_at === day).map((e) => e.habit_id)).size;
    return {
      day: getDayName(day).slice(0, 2),
      completed,
      total: totalHabits,
    };
  });

  // Monthly line chart — 4 weeks
  const monthlyData = [0, 1, 2, 3].map((w) => {
    const weekDays = last28Days.slice(w * 7, w * 7 + 7);
    const possible = totalHabits * weekDays.length;
    const done = entries.filter((e) => weekDays.includes(e.completed_at as string)).length;
    return {
      week: `S${4 - w}`,
      rate: possible > 0 ? Math.round((done / possible) * 100) : 0,
    };
  }).reverse();

  // Streak
  let streak = 0;
  for (let i = last7.length - 1; i >= 0; i--) {
    const hasEntry = entries.some((e) => e.completed_at === last7[i]);
    if (hasEntry) streak++;
    else if (streak > 0) break;
  }

  const weeklyHabitsCompleted = new Set(
    entries.filter((e) => last7.includes(e.completed_at as string)).map((e) => e.habit_id + e.completed_at)
  ).size;

  const weeklyTasksCompleted = tasks.filter((t) => t.is_completed && last7.includes(t.due_date)).length;

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
      <div>
        <h1
          className="text-xl font-bold"
          style={{ fontFamily: "Manrope, sans-serif", color: "#e5e2e1" }}
        >
          Progrès
        </h1>
        <p className="text-sm mt-0.5" style={{ color: "#958da1" }}>
          Vue d&apos;ensemble de tes performances
        </p>
      </div>

      <StatCards
        weeklyHabitsCompleted={weeklyHabitsCompleted}
        weeklyHabitsTotal={totalHabits * 7}
        currentStreak={streak}
        weeklyTasksCompleted={weeklyTasksCompleted}
      />

      <WeeklyChart data={weeklyData} />
      <MonthlyChart data={monthlyData} />
    </div>
  );
}
