import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TaskService } from '../../shared/services/task-service';
import { ContactsService } from '../../shared/services/contactsService';
import { Task, TaskStatus } from '../../shared/interfaces/task';
import { TaskCard } from './task-card/task-card';
import { AddTaskOverlay } from './add-task-overlay/add-task-overlay';
import { ToastService } from '../../shared/services/toast-service';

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
  imports: [TaskCard, AddTaskOverlay, RouterLink],
  selector: 'app-board',
  styleUrl: './board.scss',
  templateUrl: './board.html',
  host: { '(window:resize)': 'closeOverlayOnMobile()' },
})
export class Board implements OnInit {
  taskService = inject(TaskService);
  contactsService = inject(ContactsService);
  toastService = inject(ToastService);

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

  columns: BoardColumn[] = [
    { title: 'To do', status: 'todo' },
    { title: 'In progress', status: 'in-progress' },
    { title: 'Await feedback', status: 'await-feedback' },
    { title: 'Done', status: 'done' },
  ];

  /**
   * Loads tasks and contacts from Supabase.
   */
  ngOnInit(): void {
    this.taskService.loadTasks();
    this.contactsService.loadContacts();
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
}
