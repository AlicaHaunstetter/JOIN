import { Service, inject, signal } from '@angular/core';
import { SupabaseService } from './supabase-service';
import { NewTask, Task, TaskStatus } from '../interfaces/task';

/**
 * Loads and stores tasks from Supabase.
 */
@Service()
export class TaskService {
  supabase = inject(SupabaseService).client;

  /** All loaded tasks. */
  tasks = signal<Task[]>([]);

  /**
   * Loads all tasks into the tasks signal.
   */
  async loadTasks() {
    const { data, error } = await this.supabase
      .from('tasks')
      .select(`*,
    users (*)
  `)
  .order('id', { ascending: true });

  if (error) console.error(error);
  this.tasks.set(data ?? []);
  console.log(data);
  }

  /**
   * Saves a new task and adds it to the tasks signal.
   * @param task - Task data without id and created_at.
   * @returns Array with the saved task or null on error.
   */
  async addTask(task: NewTask) {
    const { data, error } = await this.supabase.from('tasks').insert(task).select();

    if (error) console.error(error);
    if (data && data.length > 0) {
      this.tasks.update((list) => [...list, data[0]]);
    }

    return data;
  }

  /**
   * Saves changed values of a task and updates it in the tasks signal.
   * @param id - Id of the task.
   * @param changes - Only the fields that changed.
   * @returns Array with the updated task or null on error.
   */
  async updateTask(id: number, changes: Partial<NewTask>) {
    const { data, error } = await this.supabase.from('tasks').update(changes).eq('id', id).select();

    if (error) console.error(error);
    if (data && data.length > 0) {
      this.tasks.update((list) => list.map((t) => (t.id === id ? data[0] : t)));
    }

    return data;
  }

  /**
   * Moves a task to another column.
   * @param id - Id of the task.
   * @param status - New column.
   * @returns Array with the updated task or null on error.
   */
  async updateStatus(id: number, status: TaskStatus) {
    return this.updateTask(id, { status });
  }

  /**
   * Deletes a task and removes it from the tasks signal.
   * @param id - Id of the task.
   * @returns Array with the deleted task or null on error.
   */
  async deleteTask(id: number) {
    const { data, error } = await this.supabase.from('tasks').delete().eq('id', id).select();

    if (error) console.error(error);
    if (data && data.length > 0) {
      this.tasks.update((list) => list.filter((t) => t.id !== id));
    }

    return data;
  }
}
