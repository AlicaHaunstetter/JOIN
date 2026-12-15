import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { TaskForm } from '../../shared/task-form/task-form';

@Component({
  imports: [TaskForm],
  selector: 'app-add-task',
  styleUrl: './add-task.scss',
  templateUrl: './add-task.html',
})
export class AddTask {
  private router = inject(Router);

  /**
   * Opens the board after a task was saved.
   */
  goToBoard(): void {
    this.router.navigate(['/board']);
  }
}
