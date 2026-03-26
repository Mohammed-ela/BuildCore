"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { toISODate } from "@/lib/utils";
import type { Task, TaskPriority } from "@/types/database";

export function useTasks(date?: string) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const targetDate = date ?? toISODate(new Date());

  const fetchTasks = useCallback(async () => {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setLoading(false); return; }

    const { data } = await supabase
      .from("tasks")
      .select("*")
      .eq("user_id", user.id)
      .eq("due_date", targetDate)
      .order("is_completed")
      .order("priority", { ascending: false });

    setTasks(data ?? []);
    setLoading(false);
  }, [targetDate]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  async function addTask(data: { title: string; priority: TaskPriority; description?: string }) {
    setError(null);
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error: err } = await supabase
      .from("tasks")
      .insert({ ...data, user_id: user.id, due_date: targetDate });
    if (err) { setError("Impossible d'ajouter la tâche."); return; }
    await fetchTasks();
  }

  async function toggleTask(id: string) {
    setError(null);
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    const supabase = createClient();
    const { error: err } = await supabase.from("tasks").update({
      is_completed: !task.is_completed,
      completed_at: !task.is_completed ? new Date().toISOString() : null,
    }).eq("id", id);
    if (err) { setError("Erreur lors de la mise à jour."); return; }
    await fetchTasks();
  }

  async function deleteTask(id: string) {
    setError(null);
    const supabase = createClient();
    const { error: err } = await supabase.from("tasks").delete().eq("id", id);
    if (err) { setError("Impossible de supprimer la tâche."); return; }
    await fetchTasks();
  }

  return { tasks, loading, error, addTask, toggleTask, deleteTask };
}
