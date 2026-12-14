import { Component, inject, input } from '@angular/core';
import { ContactsService } from '../../../shared/services/contactsService';
import { Task, TaskCategory } from '../../../shared/interfaces/task';
import { SlicePipe } from '@angular/common';
import { Contact } from '../../../shared/interfaces/contact';

/**
 * Card showing a single task on the board.
 */
@Component({
  imports: [SlicePipe],
  selector: 'app-task-card',
  styleUrl: './task-card.scss',
  templateUrl: './task-card.html',
})
export class TaskCard {
  contactService = inject(ContactsService);
  
  /** Task shown on the card, passed in by the board. */
  task = input.required<Task>();

  /**
   * Counts the finished subtasks of the task.
   * @returns Number of finished subtasks.
   */
  countFinishedSubtasks(): number {

    let amount = this.task().subtasks.filter((subtask) => subtask.done === true);
    return amount.length;
  }

  /**
   * Checks whether the category is a technical task.
   * @param category - Category of the task.
   * @returns True for a technical task, false for a user story.
   */
  checkCategory(category: TaskCategory): boolean {
    return category === 'technical-task'
  }

  /**
   * Calculates the width of the progress bar from the finished subtasks.
   * @param subtasks - Total number of subtasks, must be greater than 0.
   * @returns Width in percent, e.g. "50%".
   */
  setCurrentProgress(subtasks: number) {
    let max = 100;
    let finishedTasks = this.countFinishedSubtasks();
    let current = (finishedTasks * max) / subtasks;

    return current + "%";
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
}
