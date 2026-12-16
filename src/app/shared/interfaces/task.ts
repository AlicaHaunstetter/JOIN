import { Contact } from './contact';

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
 * A task as loaded from the database, including its assigned users.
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
  /** Assigned users, linked through the task_assignees table. */
  users: Contact[];
  subtasks: Subtask[];
  /** Time of the last move to another column, used to sort tasks within a column. */
  moved_at: string;
}

/**
 * A task without the fields the database fills in itself, used for creating new tasks.
 * Users are left out because they are saved separately in the task_assignees table.
 * moved_at is left out because the database sets it when a task is created.
 */
export type NewTask = Omit<Task, 'id' | 'created_at' | 'users' | 'moved_at'>;

/**
 * Values of the add-task form.
 */
export interface TaskFormValues {
  title: string;
  description: string;
  due_date: string;
  priority: TaskPriority;
  user_ids: number[];
  category: TaskCategory | '';
  subtasks: Subtask[];
}
