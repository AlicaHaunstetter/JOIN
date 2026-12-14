import { required, schema } from '@angular/forms/signals';
import { TaskFormValues } from '../interfaces/task';

/**
 * Validation rules for the add-task form.
 */
export const taskSchema = schema<TaskFormValues>((schemaPath) => {
  required(schemaPath.title, { message: 'This field is required' });
  required(schemaPath.due_date, { message: 'This field is required' });
  required(schemaPath.category, { message: 'This field is required' });
});
