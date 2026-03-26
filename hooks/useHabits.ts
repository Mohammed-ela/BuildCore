"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { toISODate, getLast7Days } from "@/lib/utils";
import type { Habit } from "@/types/database";
import type { HabitWithStreak } from "@/types/app";

type EntryRow = { habit_id: string; completed_at: string };

export function useHabits() {
  const [habits, setHabits] = useState<HabitWithStreak[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchHabits = useCallback(async () => {
    const supabase = createClient();
    const today = toISODate(new Date());
    const last7 = getLast7Days();

    const [{ data: rawHabits }, { data: entries }] = await Promise.all([
      supabase.from("habits").select("*").eq("is_active", true).order("created_at"),
      supabase.from("habit_entries").select("habit_id, completed_at").gte("completed_at", last7[0]),
    ]);

    if (!rawHabits) { setLoading(false); return; }

    const enriched: HabitWithStreak[] = rawHabits.map((h: Habit) => {
      const habitEntries = (entries ?? []).filter((e: EntryRow) => e.habit_id === h.id);
      const completedDates = new Set(habitEntries.map((e: EntryRow) => e.completed_at));

      const completedToday = completedDates.has(today);

      let streak = 0;
      for (let i = last7.length - 1; i >= 0; i--) {
        if (completedDates.has(last7[i])) streak++;
        else if (i < last7.length - 1) break;
      }

      return {
        ...h,
        streak,
        completedToday,
        weeklyEntries: last7.filter((d) => completedDates.has(d)),
      };
    });

    setHabits(enriched);
    setLoading(false);
  }, []);

  useEffect(() => { fetchHabits(); }, [fetchHabits]);

  async function toggleToday(habitId: string) {
    const supabase = createClient();
    const today = toISODate(new Date());
    const habit = habits.find((h) => h.id === habitId);
    if (!habit) return;

    if (habit.completedToday) {
      await supabase
        .from("habit_entries")
        .delete()
        .eq("habit_id", habitId)
        .eq("completed_at", today);
    } else {
      await supabase.from("habit_entries").insert({ habit_id: habitId, completed_at: today });
    }

    await fetchHabits();
  }

  async function addHabit(data: { title: string; description?: string; color: string }) {
    const supabase = createClient();
    await supabase.from("habits").insert(data);
    await fetchHabits();
  }

  async function deleteHabit(id: string) {
    const supabase = createClient();
    await supabase.from("habits").update({ is_active: false }).eq("id", id);
    await fetchHabits();
  }

  return { habits, loading, toggleToday, addHabit, deleteHabit, refetch: fetchHabits };
}
