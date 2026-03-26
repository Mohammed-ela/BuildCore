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
  const [error, setError] = useState<string | null>(null);

  const fetchHabits = useCallback(async () => {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setLoading(false); return; }

    const today = toISODate(new Date());
    const last7 = getLast7Days();

    const [{ data: rawHabits }, { data: entries }] = await Promise.all([
      supabase.from("habits").select("*").eq("user_id", user.id).eq("is_active", true).order("created_at"),
      supabase.from("habit_entries").select("habit_id, completed_at").eq("user_id", user.id).gte("completed_at", last7[0]),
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
    setError(null);
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const today = toISODate(new Date());
    const habit = habits.find((h) => h.id === habitId);
    if (!habit) return;

    if (habit.completedToday) {
      const { error: err } = await supabase
        .from("habit_entries")
        .delete()
        .eq("habit_id", habitId)
        .eq("user_id", user.id)
        .eq("completed_at", today);
      if (err) { setError("Erreur lors de la mise à jour."); return; }
    } else {
      const { error: err } = await supabase
        .from("habit_entries")
        .insert({ habit_id: habitId, user_id: user.id, completed_at: today });
      if (err) { setError("Erreur lors de la mise à jour."); return; }
    }

    await fetchHabits();
  }

  async function addHabit(data: { title: string; description?: string; color: string }) {
    setError(null);
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error: err } = await supabase.from("habits").insert({ ...data, user_id: user.id });
    if (err) { setError("Impossible d'ajouter l'habitude."); return; }
    await fetchHabits();
  }

  async function deleteHabit(id: string) {
    setError(null);
    const supabase = createClient();
    const { error: err } = await supabase.from("habits").update({ is_active: false }).eq("id", id);
    if (err) { setError("Impossible de supprimer l'habitude."); return; }
    await fetchHabits();
  }

  return { habits, loading, error, toggleToday, addHabit, deleteHabit, refetch: fetchHabits };
}
