import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TaskService } from '../../shared/services/task-service';
import { ContactsService } from '../../shared/services/contactsService';
import { Task, TaskStatus } from '../../shared/interfaces/task';
import { TaskCard } from './task-card/task-card';
import { AddTaskOverlay } from './add-task-overlay/add-task-overlay';
import { ToastService } from '../../shared/services/toast-service';
import { CdkDrag, CdkDragDrop, CdkDropList, CdkDropListGroup, CdkDragEnter } from '@angular/cdk/drag-drop';
import { BreakpointObserver } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { BOARD_COLUMNS } from './board-columns';
import { TaskDetail } from './task-card/task-detail/task-detail';

/**
 * Board page showing all tasks in their columns.
 */
@Component({
  imports: [TaskCard, AddTaskOverlay, RouterLink, CdkDrag, CdkDropList, CdkDropListGroup, TaskDetail],
  selector: 'app-board',
  styleUrl: './board.scss',
  templateUrl: './board.html',
  host: { '(window:resize)': 'closeOverlayOnMobile()' },
})
export class Board implements OnInit {
  taskService = inject(TaskService);
  contactsService = inject(ContactsService);
  toastService = inject(ToastService);

  /** All loaded tasks, shared with the task service. */
  tasks = this.taskService.tasks;

  /** Text in the search field. */
  searchTerm = signal('');

  /** Tasks whose title or description contains the search term (all tasks if it is empty). */
  filteredTasks = computed(() => {
    const term = this.searchTerm().trim().toLowerCase();
    if (term === '') {
      return this.tasks();
    }
    return this.tasks().filter((task) => {
      const title = task.title.toLowerCase();
      const description = (task.description ?? '').toLowerCase();
      return title.includes(term) || description.includes(term);
    });
  });

  /** True if something was searched but no task matches. */
  hasNoResults = computed(
    () => this.searchTerm().trim() !== '' && this.filteredTasks().length === 0,
  );

  /** Columns of the board in display order. */
  columns = BOARD_COLUMNS;

  /** True on screens narrower than 1024px. */
  isMobile = toSignal(
    inject(BreakpointObserver)
      .observe('(max-width: 1023px)')
      .pipe(map((result) => result.matches)),
    { initialValue: false }
  );

  /** Id of the task shown in the detail overlay, null when closed. */
  selectedTaskId = signal<number | null>(null);

  /** Task shown in the detail overlay, always the current version from the tasks signal. */
  selectedTask = computed(() => this.tasks().find(task => task.id === this.selectedTaskId()) ?? null);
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
    return this.filteredTasks().filter((task) => task.status === status);
  }

  private router = inject(Router);

  /** Whether the add-task overlay is open (desktop only). */
  isAddTaskOpen = signal(false);

  /** Column a new task is created in. */
  newTaskStatus = signal<TaskStatus>('todo');

  /**
   * Opens the add-task overlay on desktop, navigates to the add-task page on mobile.
   * @param status - Column the new task is created in.
   */
  openAddTask(status: TaskStatus = 'todo'): void {
    this.newTaskStatus.set(status);
    if (window.matchMedia('(min-width: 1024px)').matches) {
      this.isAddTaskOpen.set(true);
    } else {
      this.router.navigate(['/add-task'], { queryParams: { status: status } });
    }
  }

  /**
   * Closes the add-task overlay when the window gets smaller than desktop.
   */
  closeOverlayOnMobile() {
    if (!window.matchMedia('(min-width: 1024px)').matches) {
      this.isAddTaskOpen.set(false);
    }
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
    await this.taskService.updateStatus(event.item.data, newStatus);
  }
}