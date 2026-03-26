import type { Habit, HabitEntry, Task } from "./database";

export interface HabitWithStreak extends Habit {
  streak: number;
  completedToday: boolean;
  weeklyEntries: string[]; // ISO date strings of completions in last 7 days
}

export interface TaskWithMeta extends Task {
  isOverdue: boolean;
}

export type NavItem = {
  label: string;
  href: string;
  icon: string;
};

export interface DashboardStats {
  habitsCompletedToday: number;
  totalHabits: number;
  currentStreak: number;
  tasksToday: number;
  tasksCompletedToday: number;
}

// Re-exports for convenience
export type { Habit, HabitEntry, Task };
