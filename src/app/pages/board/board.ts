import { Component, OnInit, inject } from '@angular/core';
import { TaskService } from '../../shared/services/task-service';
import { ContactsService } from '../../shared/services/contactsService';

/**
 * Board page showing all tasks in their columns.
 */
@Component({
  imports: [],
  selector: 'app-board',
  styleUrl: './board.scss',
  templateUrl: './board.html',
})
export class Board implements OnInit {
  taskService = inject(TaskService);
  contactsService = inject(ContactsService);

  tasks = this.taskService.tasks;

  /**
   * Loads tasks and contacts from Supabase.
   */
  ngOnInit() {
    this.taskService.loadTasks();
    this.contactsService.loadContacts();
  }
}
