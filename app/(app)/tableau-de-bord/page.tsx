import { createClient } from "@/lib/supabase/server";
import { formatDate, toISODate, getLast7Days } from "@/lib/utils";
import GreetingCard from "@/components/dashboard/GreetingCard";
import StatsRow from "@/components/dashboard/StatsRow";
import HabitProgressCard from "@/components/dashboard/HabitProgressCard";
import TodayTasksCard from "@/components/dashboard/TodayTasksCard";
import AIFocusCard from "@/components/dashboard/AIFocusCard";
import GoalsCard from "@/components/dashboard/GoalsCard";

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const today = toISODate(new Date());
  const last7 = getLast7Days();

  const [profileRes, habitsRes, entriesRes, tasksRes, goalsRes] = await Promise.all([
    supabase.from("profiles").select("full_name").eq("id", user.id).single(),
    supabase.from("habits").select("*").eq("user_id", user.id).eq("is_active", true),
    supabase.from("habit_entries").select("habit_id, completed_at").eq("user_id", user.id).gte("completed_at", last7[0]),
    supabase.from("tasks").select("*").eq("user_id", user.id).eq("due_date", today),
    supabase.from("goals").select("*").eq("user_id", user.id).eq("is_active", true).limit(3),
  ]);

  const habits = habitsRes.data ?? [];
  const entries = entriesRes.data ?? [];
  const tasks = tasksRes.data ?? [];
  const goals = goalsRes.data ?? [];
  const userName = profileRes.data?.full_name;

  const todayEntries = entries.filter((e) => e.completed_at === today);
  const habitsCompletedToday = new Set(todayEntries.map((e) => e.habit_id)).size;

  // Compute streak: consecutive days where at least one habit completed
  let streak = 0;
  for (let i = last7.length - 1; i >= 0; i--) {
    const day = last7[i];
    const hasEntry = entries.some((e) => e.completed_at === day);
    if (hasEntry) streak++;
    else if (streak > 0) break;
  }

  const tasksCompleted = tasks.filter((t) => t.is_completed).length;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
      <GreetingCard
        userName={userName}
        date={formatDate(new Date())}
      />

      <StatsRow
        habitsCompleted={habitsCompletedToday}
        totalHabits={habits.length}
        streak={streak}
        tasksCompleted={tasksCompleted}
        totalTasks={tasks.length}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <HabitProgressCard
          habits={habits}
          entries={entries}
          today={today}
        />
        <TodayTasksCard tasks={tasks} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <AIFocusCard userName={userName} />
        <GoalsCard goals={goals} />
      </div>
    </div>
  );
}
