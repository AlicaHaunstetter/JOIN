import { Component, computed, inject, input } from '@angular/core';
import { ContactsService } from '../../../shared/services/contactsService';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-contact-detail',
  styleUrl: './contact-detail.scss',
  templateUrl: './contact-detail.html',
})
export class ContactDetail {
  contactService = inject(ContactsService);
  id = input<string>();

  contact = computed(() => this.contactService.contacts().find((c) => c.id === Number(this.id())));
  contactList = computed(() => {
    const contact = this.contact();
    return contact ? [contact] : [];
  });
}
