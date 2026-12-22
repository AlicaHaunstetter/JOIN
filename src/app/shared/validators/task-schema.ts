import { required, schema, validate } from '@angular/forms/signals';
import { TaskFormValues } from '../interfaces/task';

/**
 * Returns today's date in the same format as a date input, e.g. "2026-12-15".
 * Uses the local date, not UTC, so it stays correct shortly after midnight.
 * @returns Today as "yyyy-mm-dd".
 */
export function getToday(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Validation rules for the task form.
 * The past-date rule only applies when creating, so overdue tasks stay editable.
 * @param isEditing Returns true while an existing task is being edited.
 * @returns The schema for the task form.
 */
export function createTaskSchema(isEditing: () => boolean) {
  return schema<TaskFormValues>((schemaPath) => {
    required(schemaPath.title, { message: 'This field is required' });
    required(schemaPath.due_date, { message: 'This field is required' });
    required(schemaPath.category, { message: 'This field is required' });

    validate(schemaPath.due_date, ({ value }) => {
      if (isEditing() || value() === '' || value() >= getToday()) {
        return null;
      }
      return { kind: 'past-date', message: 'The due date cannot be in the past' };
    });
  });
}
