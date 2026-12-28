import { Component, OnInit, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../shared/services/task-service';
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
    if (this.tasks().length === 0) {
      await this.taskService.loadTasks();
    }
  }

  /**
   * Counts the tasks with the given status.
   * @param status - Column status to count.
   * @returns Number of matching tasks.
   */
  countByStatus(status: TaskStatus) {
    return this.tasks().filter((t) => t.status === status).length;
  }
}
