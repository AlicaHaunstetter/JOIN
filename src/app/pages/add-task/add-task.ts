import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { TaskForm } from '../../shared/task-form/task-form';
import { TaskStatus } from '../../shared/interfaces/task';

@Component({
  imports: [TaskForm],
  selector: 'app-add-task',
  styleUrl: './add-task.scss',
  templateUrl: './add-task.html',
})
export class AddTask {
  /** Column from the ?status= part of the URL, empty when opened via the nav. */
  status = input<TaskStatus>();

  private router = inject(Router);

  /**
   * Opens the board after a task was saved.
   */
  goToBoard(): void {
    this.router.navigate(['/board']);
  }
}
