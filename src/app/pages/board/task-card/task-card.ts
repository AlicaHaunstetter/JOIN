import { Component, inject, input } from '@angular/core';
import { ContactsService } from '../../../shared/services/contactsService';
import { Task, TaskCategory } from '../../../shared/interfaces/task';
import { SlicePipe } from '@angular/common';

@Component({
  imports: [SlicePipe],
  selector: 'app-task-card',
  styleUrl: './task-card.scss',
  templateUrl: './task-card.html',
})
export class TaskCard {
  contactService = inject(ContactsService);
  
  task = input.required<Task>();

  countFinishedSubtasks(): number {

    let amount = this.task().subtasks.filter((subtask) => subtask.done === true);
    return amount.length;
  }

  checkCategory(category: TaskCategory): boolean {
    return category === 'technical-task'
  }

  setCurrentProgress(subtasks: number) {
    let max = 100;
    let finishedTasks = this.countFinishedSubtasks();
    let current = (finishedTasks * max) / subtasks;

    return current + "%";
  }
}
