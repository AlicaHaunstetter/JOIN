import { Component, inject, input, output, signal } from '@angular/core';
import { Task } from '../../../../shared/interfaces/task';
import { Contact } from '../../../../shared/interfaces/contact';
import { ContactsService } from '../../../../shared/services/contactsService';
import { TaskService } from '../../../../shared/services/task-service';
import { TaskForm } from '../../../../shared/task-form/task-form';
import { DatePipe } from '@angular/common';
import { ToastService } from '../../../../shared/services/toast-service';

/**
 * Overlay showing all details of a task.
 */
@Component({
  imports: [TaskForm, DatePipe],
  selector: 'app-task-detail',
  styleUrl: './task-detail.scss',
  templateUrl: './task-detail.html',
})
export class TaskDetail {
  contactService = inject(ContactsService);
  taskService = inject(TaskService);
  toastService = inject(ToastService);

  /** Task shown in the overlay. */
  task = input.required<Task>();

  /** Emitted when the overlay has finished closing. */
  closed = output<void>();

  /** True while the slide-out animation runs. */
  isClosing = signal(false);

  /** Whether the edit form is shown instead of the details. */
  isEditing = signal(false);

  /** True when the task should be deleted once the slide-out has finished. */
  isDeleting = signal(false);

  /**
   * Starts the slide-out animation.
   */
  close(): void {
    this.isClosing.set(true);
  }

  /**
   * Tells the board to remove the overlay once the slide-out has finished.
   * If delete was clicked, the task is deleted afterwards.
   * @param event - Animation event of the overlay card.
   */
  onAnimationEnd(event: AnimationEvent): void {
    if (event.target !== event.currentTarget) {
      return;
    }
    if (this.isClosing()) {
      const id = this.task().id;
      this.closed.emit();
      if (this.isDeleting()) {
        this.deleteTask(id);
      }
    }
  }

  /**
   * Returns the initials shown in the avatar of an assigned user.
   * @param user - Assigned user.
   * @returns One or two uppercase letters.
   */
  getInitials(user: Contact): string {
    return this.contactService.getInitials(user);
  }

  /**
   * Returns the avatar color of an assigned user.
   * @param user - Assigned user.
   * @returns Hex color string.
   */
  getAvatarColor(user: Contact): string {
    return this.contactService.getAvatarColor(user);
  }

  /**
   * Checks or unchecks a subtask and saves the change.
   * @param index - Position of the subtask in the list.
   */
  updateSubtaskStatus(index: number) {
    const subtasks = this.task().subtasks.map((subtask, i) =>
      i === index ? { ...subtask, done: !subtask.done } : subtask,
    );
    this.taskService.updateTask(this.task().id, { subtasks });
  }

  /**
   * Marks the task for deletion and starts the slide-out animation.
   * The task is deleted in onAnimationEnd, so the animation can finish first.
   */
  closeAndDelete(): void {
    this.isDeleting.set(true);
    this.close();
  }
  /**
   * Deletes the task and shows a toast if it worked.
   * @param id - Id of the task to delete.
   */
  async deleteTask(id: number): Promise<void> {
    const result = await this.taskService.deleteTask(id);
    if (result && result.length > 0) {
      this.toastService.show('Task deleted');
    }
  }
}
