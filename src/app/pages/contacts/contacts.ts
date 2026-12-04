import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ContactsService } from '../../shared/services/contactsService';

@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-contacts',
  styleUrl: './contacts.scss',
  templateUrl: './contacts.html',
})
export class Contacts {

  contactService = inject(ContactsService);

  async ngOnInit() {
   await this.contactService.readRows();
  }
}
