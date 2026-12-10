import { Component, OnInit, inject } from '@angular/core';
import { TaskService } from '../../shared/services/task-service';
import { ContactsService } from '../../shared/services/contactsService';
import { Task, TaskStatus } from '../../shared/interfaces/task';
import { TaskCard } from './task-card/task-card';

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
  imports: [TaskCard],
  selector: 'app-board',
  styleUrl: './board.scss',
  templateUrl: './board.html',
})
export class Board implements OnInit {
  taskService = inject(TaskService);
  contactsService = inject(ContactsService);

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
    const result: Task[] = [];
    const allTasks = this.tasks();
    for (let i = 0; i < allTasks.length; i++) {
      if (allTasks[i].status === status) {
        result.push(allTasks[i]);
      }
    }
    return result;
  }
}
