"use client";

import { useState, useEffect, useCallback } from "react";
import { createClient } from "@/lib/supabase/client";
import { toISODate } from "@/lib/utils";
import type { Task, TaskPriority } from "@/types/database";

export function useTasks(date?: string) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const targetDate = date ?? toISODate(new Date());

  const fetchTasks = useCallback(async () => {
    const supabase = createClient();
    const { data } = await supabase
      .from("tasks")
      .select("*")
      .eq("due_date", targetDate)
      .order("is_completed")
      .order("priority", { ascending: false });

    setTasks(data ?? []);
    setLoading(false);
  }, [targetDate]);

  useEffect(() => { fetchTasks(); }, [fetchTasks]);

  async function addTask(data: { title: string; priority: TaskPriority; description?: string }) {
    const supabase = createClient();
    await supabase.from("tasks").insert({ ...data, due_date: targetDate });
    await fetchTasks();
  }

  async function toggleTask(id: string) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    const supabase = createClient();
    await supabase.from("tasks").update({
      is_completed: !task.is_completed,
      completed_at: !task.is_completed ? new Date().toISOString() : null,
    }).eq("id", id);
    await fetchTasks();
  }

  async function deleteTask(id: string) {
    const supabase = createClient();
    await supabase.from("tasks").delete().eq("id", id);
    await fetchTasks();
  }

  return { tasks, loading, addTask, toggleTask, deleteTask };
}
