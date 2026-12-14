import { Component, OnInit, inject } from '@angular/core';
import { TaskService } from '../../shared/services/task-service';
import { ContactsService } from '../../shared/services/contactsService';
import { Task, TaskStatus } from '../../shared/interfaces/task';
import { TaskCard } from './task-card/task-card';
import {CdkDrag, CdkDragDrop, CdkDropList, moveItemInArray} from '@angular/cdk/drag-drop';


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
  imports: [TaskCard, CdkDrag, CdkDropList],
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
async ngOnInit() {
  this.contactsService.loadContacts();
  await this.taskService.loadTasks();
  console.log(this.tasks());
}

  async test() {
    await console.log(this.tasks());
  }

  /**
   * Returns all tasks matching the given column status.
   * @param status - Target column status.
   * @returns Array of matching tasks.
   */
  getTasksByStatus(status: TaskStatus): Task[] {
    return this.tasks().filter((task) => task.status === status)
  }

drop(event: CdkDragDrop<Task[]>) {
  const columnTasks = event.container.data;
  const allTasks = [...this.tasks()];

  const from = allTasks.indexOf(columnTasks[event.previousIndex]);
  const to = allTasks.indexOf(columnTasks[event.currentIndex]);

  moveItemInArray(allTasks, from, to);
  this.tasks.set(allTasks);
}
}
