import { Contact } from "./contact";

/** Column on the board. Same values as the enum task_status in Supabase. */
export type TaskStatus = 'todo' | 'in-progress' | 'await-feedback' | 'done';

/** Same values as the enum task_priority in Supabase. */
export type TaskPriority = 'urgent' | 'medium' | 'low';

/** Same values as the enum task_category in Supabase. */
export type TaskCategory = 'user-story' | 'technical-task';

/**
 * A subtask inside a task.
 */
export interface Subtask {
  title: string;
  done: boolean;
}

/**
 * A task as stored in the database.
 */
export interface Task {
  id: number;
  created_at: string;
  title: string;
  description: string | null;
  due_date: string;
  priority: TaskPriority;
  category: TaskCategory;
  status: TaskStatus;
  users: Contact[];
  subtasks: Subtask[];
}

/**
 * A task without the fields the database fills in itself, used for creating new tasks.
 */
export type NewTask = Omit<Task, 'id' | 'created_at' | 'users'>;
