import { Component, OnInit, inject, signal } from '@angular/core';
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
    return this.tasks().filter((task) => task.status === status);
  }

  private router = inject(Router);

  /** Whether the add-task overlay is open (desktop only). */
  isAddTaskOpen = signal(false);

  /**
   * Opens the add-task overlay on desktop, navigates to the add-task page on mobile.
   */
  openAddTask(): void {
    if (window.matchMedia('(min-width: 1024px)').matches) {
      this.isAddTaskOpen.set(true);
    } else {
      this.router.navigate(['/add-task']);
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
