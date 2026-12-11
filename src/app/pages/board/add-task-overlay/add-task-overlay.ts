import { Component, output } from '@angular/core';
import { TaskForm } from '../../../shared/task-form/task-form';

@Component({
  imports: [TaskForm],
  selector: 'app-add-task-overlay',
  styleUrl: './add-task-overlay.scss',
  templateUrl: './add-task-overlay.html',
})
export class AddTaskOverlay {
  closed = output<void>();
}
