import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { ContactsService } from '../../shared/services/contactsService';
import { Contact } from '../../shared/interfaces/contact';
import { ContactForm } from './contact-form/contact-form';
import { ToastService } from '../../shared/services/toast-service';

/**
 * Contacts page component displaying contacts grouped by starting letter.
 */
@Component({
  imports: [RouterLink, RouterLinkActive, RouterOutlet, ContactForm],
  selector: 'app-contacts',
  styleUrl: './contacts.scss',
  templateUrl: './contacts.html',
})

export class Contacts implements OnInit {
  contactService = inject(ContactsService);
  toastService = inject(ToastService);

  /** All loaded contacts, shared with the contacts service. */
  contacts = this.contactService.contacts;

  /** Starting letters of all contacts in alphabetical order. */
  letters = computed(() => this.getSectionLetters(this.contacts()));
  detailOpen = signal(false);

  /** Whether the add contact modal is open. */
  isFormOpen = signal(false);

  /**
   * Loads contacts from Supabase via the service.
   */
  ngOnInit() {
    this.contactService.loadContacts();
  }

  /**
   * Extracts unique, alphabetically sorted starting letters from contacts.
   * @param contacts Array of contacts.
   * @returns Sorted array of uppercase starting letters.
   */
  getSectionLetters(contacts: Contact[]): string[] {
    const result: string[] = [];
    for (let i = 0; i < contacts.length; i++) {
      const letter = contacts[i].name.trim().charAt(0).toUpperCase();
      if (letter !== '' && !result.includes(letter)) {
        result.push(letter);
      }
    }
    return result.sort();
  }

  /**
   * Returns all contacts whose name starts with the given letter.
   * @param letter Uppercase section letter.
   * @returns Array of matching contacts.
   */
  getContactsByLetter(letter: string): Contact[] {
    const result: Contact[] = [];
    for (let i = 0; i < this.contacts().length; i++) {
      const firstChar = this.contacts()[i].name.trim().charAt(0).toUpperCase();
      if (firstChar === letter) {
        result.push(this.contacts()[i]);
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
    return this.contactService.getInitials(contact);
  }

  /**
   * Returns a consistent badge color from the palette for a contact.
   * @param contact Target contact object.
   * @returns Hex color string.
   */
  getAvatarColor(contact: Contact): string {
    return this.contactService.getAvatarColor(contact);
  }
}