import { Component, OnInit, inject, signal } from '@angular/core';
import { TaskService } from '../../shared/services/task-service';
import { ContactsService } from '../../shared/services/contactsService';
import { Task, TaskStatus } from '../../shared/interfaces/task';
import { TaskCard } from './task-card/task-card';
import { CdkDrag, CdkDragDrop, CdkDropList, CdkDropListGroup, CdkDragEnter } from '@angular/cdk/drag-drop';
import { BreakpointObserver } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';

/**
 * Represents a single column configuration on the board.
 */
interface BoardColumn {
  title: string;
  status: TaskStatus;
}

/**
 * Board page showing all tasks in their columns.
 */
@Component({
  imports: [TaskCard, CdkDrag, CdkDropList, CdkDropListGroup],
  selector: 'app-board',
  styleUrl: './board.scss',
  templateUrl: './board.html',
})
export class Board implements OnInit {
  taskService = inject(TaskService);
  contactsService = inject(ContactsService);

  /** All loaded tasks, shared with the task service. */
  tasks = this.taskService.tasks;

  /** Columns of the board in display order. */
  columns: BoardColumn[] = [
    { title: 'To do', status: 'todo' },
    { title: 'In progress', status: 'in-progress' },
    { title: 'Await feedback', status: 'await-feedback' },
    { title: 'Done', status: 'done' },
  ];

  /** True on screens narrower than 1024px. */
  isMobile = toSignal(
    inject(BreakpointObserver)
      .observe('(max-width: 1023px)')
      .pipe(map((result) => result.matches)),
    { initialValue: false }
  );

  /**
   * Loads tasks and contacts from Supabase.
   */
  async ngOnInit() {
    this.contactsService.loadContacts();
    await this.taskService.loadTasks();
  }

  /**
   * Returns all tasks matching the given column status.
   * @param status - Target column status.
   * @returns Array of matching tasks.
   */
  getTasksByStatus(status: TaskStatus): Task[] {
    return this.tasks().filter((task) => task.status === status)
  }

  /** Column the dragged task is currently over, or null. */
  hoveredColumn = signal<TaskStatus | null>(null);

  /**
   * Shows the drop slot when a dragged task enters a column other than its own.
   * @param event - Drag event with the dragged task as data.
   * @param status - Status of the column that was entered.
   */
  onEnter(event: CdkDragEnter<any, Task>, status: TaskStatus) {
    if (event.item.data.status !== status) {
      this.hoveredColumn.set(status);
    }
  }

  /**
   * Saves the new status when a task is dropped into another column.
   * Drops inside the same column are ignored.
   * @param event - Drop event with the dragged task as data and the target column status as container id.
   */
  async drop(event: CdkDragDrop<any, any, Task>) {
    this.hoveredColumn.set(null);
    if (event.previousContainer === event.container) return;

    const newStatus = event.container.id as TaskStatus;
    await this.taskService.updateStatus(event.item.data.id, newStatus);
  }
}
