import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ContactsService } from '../../shared/services/contactsService';
import { EditContact } from './edit-contact/edit-contact';

export interface Contact {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
  phone: string;
}

/**
 * Contacts page component displaying contacts grouped by starting letter.
 */
@Component({
  imports: [RouterLink, RouterOutlet, EditContact],
  selector: 'app-contacts',
  styleUrl: './contacts.scss',
  templateUrl: './contacts.html',
})
export class Contacts implements OnInit {
  contactService = inject(ContactsService);
  cdr = inject(ChangeDetectorRef);

  contacts: Contact[] = [];
  letters: string[] = [];
  selectedContact: Contact | null = null;
  avatarColors: string[] = [
    '#FF7A00', '#9327FF', '#6E52FF', '#FC71FF', '#FFBB2B',
    '#1FD7C1', '#462F8A', '#FF4646', '#00BEE8', '#29ABE2',
  ];

  /**
   * Loads contacts from Supabase and builds the alphabetical letter sections.
   */
  async ngOnInit(): Promise<void> {
    this.contacts = await this.contactService.readRows();
    this.letters = this.getSectionLetters(this.contacts);
    this.cdr.detectChanges();
  }

  /**
   * Extracts unique, alphabetically sorted starting letters from contacts.
   * @param contacts Array of contacts.
   * @returns Sorted array of uppercase starting letters.
   */
  getSectionLetters(contacts: Contact[]): string[] {
    const result: string[] = [];
    for (let i = 0; i < contacts.length; i++) {
      const letter = contacts[i].firstname.charAt(0).toUpperCase();
      if (letter !== '' && !result.includes(letter)) {
        result.push(letter);
      }
    }
    return result.sort();
  }

  /**
   * Returns all contacts whose first name starts with the given letter.
   * @param letter Uppercase section letter.
   * @returns Array of matching contacts.
   */
  getContactsByLetter(letter: string): Contact[] {
    const result: Contact[] = [];
    for (let i = 0; i < this.contacts.length; i++) {
      const firstChar = this.contacts[i].firstname.charAt(0).toUpperCase();
      if (firstChar === letter) {
        result.push(this.contacts[i]);
      }
    }
    return result;
  }

  /**
   * Returns uppercase initials from a contact's first and last name.
   * @param contact Target contact object.
   * @returns Two-letter uppercase initials.
   */
  getInitials(contact: Contact): string {
    const first = contact.firstname.charAt(0).toUpperCase();
    const last = contact.lastname.charAt(0).toUpperCase();
    return first + last;
  }

  /**
   * Returns a consistent badge color from the palette for a contact.
   * @param contact Target contact object.
   * @returns Hex color string.
   */
  getAvatarColor(contact: Contact): string {
    const index = contact.id % this.avatarColors.length;
    return this.avatarColors[index];
  }

  /**
   * Opens the edit modal for the selected contact.
   * @param contact Target contact to edit.
   * @param event Click event to stop link navigation.
   */
  openEdit(contact: Contact, event: Event): void {
    event.preventDefault();
    event.stopPropagation();
    this.selectedContact = contact;
  }

  /**
   * Closes the edit modal.
   */
  closeEdit(): void {
    this.selectedContact = null;
  }

  /**
   * Reloads contacts after an update or deletion and closes the modal.
   */
  async refreshContacts(): Promise<void> {
    this.selectedContact = null;
    await this.ngOnInit();
  }
}
