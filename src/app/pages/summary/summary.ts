import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { TaskService } from '../../shared/services/task-service';
import { AuthService } from '../../shared/services/auth-service';
import { TaskStatus } from '../../shared/interfaces/task';

/**
 * Summary page with key numbers about all tasks.
 */
@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-summary',
  styleUrl: './summary.scss',
  templateUrl: './summary.html',
})
export class Summary implements OnInit {
  taskService = inject(TaskService);
  tasks = this.taskService.tasks;

  todo = computed(() => this.countByStatus('todo'));
  inProgress = computed(() => this.countByStatus('in-progress'));
  awaitFeedback = computed(() => this.countByStatus('await-feedback'));
  done = computed(() => this.countByStatus('done'));
  total = computed(() => this.tasks().length);

  authService = inject(AuthService);

  /** Name of the logged-in user, "Guest" for guests. */
  userName = this.authService.userName;

  /** True if the user is logged in as a guest (anonymous login). */
  isGuest = computed(() => this.authService.user()?.is_anonymous ?? false);

  router = inject(Router);

  /** True right after login: shows the full-screen greeting on mobile. */
  showMobileGreeting = signal(this.cameFromLogin());

  /** Greeting by time of day. */
  greeting = this.getGreeting();

  /** Number of tasks with priority urgent. */
  urgent = computed(() => this.tasks().filter((t) => t.priority === 'urgent').length);

  /** Earliest due date of all urgent tasks that are not done, or null if there is none. */
  upcomingDeadline = computed(() => {
    const dates = this.tasks()
      .filter((t) => t.priority === 'urgent' && t.status !== 'done')
      .map((t) => t.due_date)
      .sort();
    return dates[0] ?? null;
  });

  /** Loads the tasks if the board has not loaded them yet. */
  async ngOnInit() {
    if (this.showMobileGreeting()) {
      setTimeout(() => this.showMobileGreeting.set(false), 2000);
    }
    if (this.tasks().length === 0) {
      await this.taskService.loadTasks();
    }
  }

  /**
   * Checks if the user came directly from the login page.
   * @returns True if the previous page was the login page.
   */
  cameFromLogin() {
    const previous = this.router.currentNavigation()?.previousNavigation;
    return previous?.finalUrl?.toString().startsWith('/login') ?? false;
  }

  /**
   * Counts the tasks with the given status.
   * @param status - Column status to count.
   * @returns Number of matching tasks.
   */
  countByStatus(status: TaskStatus) {
    return this.tasks().filter((t) => t.status === status).length;
  }

  /**
   * Returns the greeting for the current time of day.
   * @returns Good morning, Good afternoon or Good evening.
   */
  getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  }
}
