import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { TaskFormValues, TaskPriority } from '../interfaces/task';
import { taskSchema } from '../validators/task-schema';

/** Start values of an empty form. */
const EMPTY_TASK: TaskFormValues = {
  title: '',
  description: '',
  due_date: '',
  priority: 'medium',
};

/**
 * Form for creating a task. Used on the add-task page and in the board overlay.
 */
@Component({
  imports: [FormField],
  selector: 'app-task-form',
  styleUrl: './task-form.scss',
  templateUrl: './task-form.html',
})
export class TaskForm {
  /** Current values of the form fields. */
  taskModel = signal<TaskFormValues>(EMPTY_TASK);

  /** Signal form with the validation rules for all fields. */
  taskForm = form(this.taskModel, taskSchema);

  /** Options of the priority buttons. */
  priorities: { value: TaskPriority; label: string }[] = [
    { value: 'urgent', label: 'Urgent' },
    { value: 'medium', label: 'Medium' },
    { value: 'low', label: 'Low' },
  ];
}
