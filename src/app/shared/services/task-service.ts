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
   * Loads all tasks with their assigned users into the tasks signal.
   * Tasks are sorted by their last move, so moved tasks appear at the end of their column.
   */
  async loadTasks() {
    const { data, error } = await this.supabase
      .from('tasks')
      .select(`*, users (*)`)
      .order('moved_at', { ascending: true })
      .order('id', { ascending: true });

    if (error) console.error(error);
    this.tasks.set(data ?? []);
  }

  /**
   * Saves a new task, assigns the users to it and reloads all tasks.
   * @param task - Task data without id, created_at and users.
   * @param userIds - Ids of the users assigned to the task.
   * @returns Array with the saved task (without users) or null on error.
   */
  async addTask(task: NewTask, userIds: number[]) {

    const { data, error } = await this.supabase
      .from('tasks')
      .insert(task)
      .select();

    if (error) console.error(error);

    if (data && data.length > 0) {
      await this.assignUsers(data[0].id, userIds);
      await this.loadTasks();
    }

    return data;
  }

  /**
   * Assigns users to a task by saving them in the task_assignees table.
   * @param taskId - Id of the task.
   * @param userIds - Ids of the users to assign.
   */
  async assignUsers(taskId: number, userIds: number[]) {
    const taskAssignees = userIds.map((userId) => ({
      task_id: taskId, user_id: userId
    }));

    const { error } = await this.supabase
      .from('task_assignees')
      .insert(taskAssignees)

    if (error) console.error(error);
  }

  /**
   * Saves changed values of a task and reloads all tasks.
   * @param id - Id of the task.
   * @param changes - Only the fields that changed.
   * @param userIds - Ids of all users assigned from now on. Leave out to keep the current users.
   * @returns Array with the updated task (without users) or null on error.
   */
  async updateTask(id: number, changes: Partial<NewTask>, userIds?: number[]) {
    const { data, error } = await this.supabase
      .from('tasks')
      .update(changes)
      .eq('id', id)
      .select();

    if (error) console.error(error);
    if (data && data.length > 0) {
      if (userIds) {
        await this.removeUsers(data[0].id);
        await this.assignUsers(data[0].id, userIds);
      }
      await this.loadTasks();
    }

    return data;
  }

  /**
   * Removes all assigned users from a task.
   * @param taskId - Id of the task.
   */
  async removeUsers(taskId: number) {
    const { error } = await this.supabase
      .from('task_assignees')
      .delete()
      .eq('task_id', taskId)

    if (error) console.error(error);
  }

  /**
   * Moves a task to the end of another column.
   * The tasks signal is updated right away, then the new status is saved.
   * If saving fails, all tasks are reloaded to undo the change.
   * @param task - Task to move.
   * @param status - New column.
   */
  async updateStatus(task: Task, status: TaskStatus) {
    const movedTask = { ...task, status, moved_at: new Date().toISOString() };

    this.tasks.update((list) => [...list.filter((t) => t.id !== task.id), movedTask]);

    const { error } = await this.supabase
      .from('tasks')
      .update({ status, moved_at: movedTask.moved_at })
      .eq('id', task.id);

    if (error) {
      console.error(error);
      await this.loadTasks();
    }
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
