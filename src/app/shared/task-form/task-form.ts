import {
  Component,
  ElementRef,
  OnInit,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { ContactsService } from '../services/contactsService';
import { form, FormField, submit } from '@angular/forms/signals';
import {
  NewTask,
  Subtask,
  Task,
  TaskCategory,
  TaskFormValues,
  TaskPriority,
  TaskStatus,
} from '../interfaces/task';
import { TaskService } from '../services/task-service';
import { ToastService } from '../services/toast-service';
import { createTaskSchema, getToday } from '../validators/task-schema';

/** Start values of an empty form. */
const EMPTY_TASK: TaskFormValues = {
  title: '',
  description: '',
  due_date: '',
  priority: 'medium',
  user_ids: [],
  category: '',
  subtasks: [],
};

/**
 * Form for creating a task. Used on the add-task page and in the board overlay.
 */
@Component({
  imports: [FormField],
  selector: 'app-task-form',
  styleUrl: './task-form.scss',
  templateUrl: './task-form.html',
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '[class.single-column]': 'singleColumn()',
    '[class.edit-mode]': 'task() !== null',
  },
})
export class TaskForm implements OnInit {
  contactsService = inject(ContactsService);
  taskService = inject(TaskService);
  toastService = inject(ToastService);

  /** Column the new task is created in. */
  status = input<TaskStatus>('todo');

  /** Task to edit. If set, the form is prefilled and saves changes instead of creating a task. */
  task = input<Task | null>(null);

  /** Emitted after the task was saved. */
  saved = output<void>();

  /** Current values of the form fields. */
  taskModel = signal<TaskFormValues>(EMPTY_TASK);

  /** Signal form with the validation rules for all fields. */
  taskForm = form(
    this.taskModel,
    createTaskSchema(() => this.task() !== null),
  );

  /** Today as "yyyy-mm-dd", used to grey out past days in the date picker. */
  today = getToday();

  /** Text that is currently typed into the subtask field. */
  newSubtask = signal('');

  /** Position of the subtask that is currently edited, or null if none. */
  editingIndex = signal<number | null>(null);

  /** Text of the subtask that is currently edited. */
  editText = signal('');

  /** The edit field, only exists while a subtask is edited. */
  editInput = viewChild<ElementRef<HTMLInputElement>>('editInput');

  /** Puts the cursor into the edit field as soon as it appears. */
  private focusEditInput = effect(() => {
    this.editInput()?.nativeElement.focus();
  });

  /** Options of the priority buttons. */
  priorities: { value: TaskPriority; label: string }[] = [
    { value: 'urgent', label: 'Urgent' },
    { value: 'medium', label: 'Medium' },
    { value: 'low', label: 'Low' },
  ];

  /** Dropdown that is currently open, null if both are closed. */
  openDropdown = signal<'assigned' | 'category' | null>(null);

  /** Contacts that are assigned to the task. */
  selectedContacts = computed(() =>
    this.contactsService.contacts().filter((contact) => this.isAssigned(contact.id)),
  );

  /**
   * Loads the contacts for the dropdown.
   */
  ngOnInit(): void {
    this.contactsService.loadContacts();
    const task = this.task();
    if (task) {
      this.fillForm(task);
    }
  }

  /**
   * Puts the values of an existing task into the form fields.
   */
  fillForm(task: Task): void {
    this.taskModel.set({
      title: task.title,
      description: task.description ?? '',
      due_date: task.due_date,
      priority: task.priority,
      user_ids: task.users.map((user) => user.id),
      category: task.category,
      subtasks: task.subtasks,
    });
  }

  /**
   * Opens a dropdown, or closes it if it is already open.
   * @param name - Dropdown that was clicked.
   */
  toggleDropdown(name: 'assigned' | 'category'): void {
    const isOpen = this.openDropdown() === name;
    this.closeDropdown();
    if (!isOpen) this.openDropdown.set(name);
  }

  /**
   * Closes the open dropdown. The category counts as touched afterwards, so its error can show.
   */
  closeDropdown(): void {
    if (this.openDropdown() === 'category') this.taskForm.category().markAsTouched();
    this.openDropdown.set(null);
  }

  /**
   * Closes the open dropdown when the click was outside of a dropdown.
   * @param event - Click anywhere on the page.
   */
  onDocumentClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (!target.closest('.dropdown')) this.closeDropdown();
  }

  /**
   * Checks whether a contact is assigned to the task.
   * @param id - Id of the contact.
   * @returns True if the contact is assigned.
   */
  isAssigned(id: number): boolean {
    return this.taskModel().user_ids.includes(id);
  }

  /**
   * Assigns a contact to the task, or removes it if it is already assigned.
   * @param id - Id of the contact.
   */
  toggleContact(id: number): void {
    const assignedIds = this.taskModel().user_ids;
    let newIds: number[];

    if (this.isAssigned(id)) {
      newIds = assignedIds.filter((assignedId) => assignedId !== id);
    } else {
      newIds = [...assignedIds, id];
    }

    this.taskForm.user_ids().value.set(newIds);
  }

  /** Options of the category dropdown. */
  categories: { value: TaskCategory; label: string }[] = [
    { value: 'technical-task', label: 'Technical Task' },
    { value: 'user-story', label: 'User Story' },
  ];

  /**
   * Returns the text shown on the category dropdown.
   * @returns Label of the selected category, or a placeholder.
   */
  getCategoryLabel(): string {
    const category = this.taskModel().category;

    if (category === 'technical-task') {
      return 'Technical Task';
    } else if (category === 'user-story') {
      return 'User Story';
    } else {
      return 'Select task category';
    }
  }

  /**
   * Sets the category and closes the dropdown.
   * @param category - Selected category.
   */
  selectCategory(category: TaskCategory): void {
    this.taskForm.category().value.set(category);
    this.closeDropdown();
  }
  /** Whether the form is shown in the board overlay (Cancel instead of Clear). */
  isOverlay = input(false);

  /** Keeps the mobile layout (one column) on desktop too, e.g. in the narrow task detail overlay. */
  singleColumn = input(false);

  /** Emitted when the cancel button is clicked (overlay only). */
  cancelled = output<void>();

  /**
   * Adds the typed subtask to the list. Empty input is ignored.
   */
  addSubtask(): void {
    const title = this.newSubtask().trim();
    if (title === '') {
      return;
    }
    const newItem: Subtask = { title: title, done: false };
    this.taskForm.subtasks().value.update((list) => [...list, newItem]);
    this.newSubtask.set('');
  }

  /**
   * Prevents Enter from submitting the whole form and adds the subtask instead.
   */
  onSubtaskEnter(event: Event): void {
    event.preventDefault();
    this.addSubtask();
  }

  /**
   * Removes the subtask at the given position from the list.
   */
  deleteSubtask(index: number): void {
    this.taskForm.subtasks().value.update((list) => list.filter((subtask, i) => i !== index));
    this.editingIndex.set(null);
  }

  /**
   * Switches a subtask into edit mode.
   */
  startEditSubtask(index: number): void {
    this.editingIndex.set(index);
    this.editText.set(this.taskForm.subtasks().value()[index].title);
  }

  /**
   * Saves the edited title. An empty title deletes the subtask.
   */
  saveSubtask(): void {
    const index = this.editingIndex();
    const title = this.editText().trim();
    if (index === null) {
      return;
    }
    if (title === '') {
      this.deleteSubtask(index);
      return;
    }
    this.taskForm
      .subtasks()
      .value.update((list) =>
        list.map((subtask, i) => (i === index ? { ...subtask, title: title } : subtask)),
      );
    this.editingIndex.set(null);
  }

  /**
   * Prevents Enter from submitting the form and saves the edited subtask instead.
   */
  onEditEnter(event: Event): void {
    event.preventDefault();
    this.saveSubtask();
  }

  /**
   * Closes the overlay, or clears the form on the add-task page.
   */
  onCancel(): void {
    if (this.isOverlay()) {
      this.cancelled.emit();
    } else {
      this.resetForm();
    }
  }
  /**
   * Shows all errors if the form is invalid, otherwise creates or updates the task.
   */
  onSubmit(event: Event) {
    event.preventDefault();
    submit(this.taskForm, async () => {
      const task = this.task();
      if (task) {
        await this.updateTask(task);
      } else {
        await this.createTask();
      }
    });
  }

  /**
   * Converts the form values into the format of the database.
   * @param status - Column of the task.
   */
  getTaskData(status: TaskStatus): NewTask {
    const values = this.taskModel();
    return {
      title: values.title,
      description: values.description,
      due_date: values.due_date,
      priority: values.priority,
      category: values.category as TaskCategory,
      status: status,
      subtasks: values.subtasks,
    };
  }

  /**
   * Saves the form values as a new task, shows a toast and tells the parent.
   */
  async createTask(): Promise<void> {
    const newTask = this.getTaskData(this.status());
    const result = await this.taskService.addTask(newTask, this.taskModel().user_ids);
    if (!result) {
      return;
    }
    this.resetForm();
    this.toastService.show('Task added to board');
    this.saved.emit();
  }

  /**
   * Saves the changed values of an existing task and tells the parent.
   * @param task - The task that is edited.
   */
  async updateTask(task: Task): Promise<void> {
    const changes = this.getTaskData(task.status);
    const result = await this.taskService.updateTask(task.id, changes, this.taskModel().user_ids);
    if (!result) {
      return;
    }
    this.toastService.show('Task updated');
    this.saved.emit();
  }

  /**
   * Clears all field values and the touched/dirty state.
   */
  resetForm(): void {
    this.taskModel.set(EMPTY_TASK);
    this.taskForm().reset();
    this.newSubtask.set('');
    this.editingIndex.set(null);
  }
}
