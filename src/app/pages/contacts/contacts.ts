import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

export interface Contact {
  id: number;
  firstname: string;
  lastname: string;
  email: string;
}

/**
 * Contacts page component displaying contacts grouped by starting letter.
 */
@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-contacts',
  styleUrl: './contacts.scss',
  templateUrl: './contacts.html',
})
export class Contacts implements OnInit {
  contacts: Contact[] = [
    { id: 1, firstname: 'Michelle', lastname: 'Reuter', email: 'michelle.reuter1998@web.de' },
    { id: 2, firstname: 'Alica', lastname: 'Haunstetter', email: 'alicia.haunstetter@web.de' },
    { id: 3, firstname: 'Jin', lastname: 'Jang', email: 'jin.jang@web.de' },
    { id: 4, firstname: 'Karen', lastname: 'Maier', email: 'k.maier123@web.de' },
    { id: 5, firstname: 'Otto', lastname: 'Refkes', email: 'badeschlappen545@gmail.com' },
    { id: 6, firstname: 'Anton', lastname: 'Ulfeson', email: 'ulfesona@mailbox.org' },
  ];

  letters: string[] = [];
  avatarColors: string[] = [
    '#FF7A00', '#9327FF', '#6E52FF', '#FC71FF', '#FFBB2B',
    '#1FD7C1', '#462F8A', '#FF4646', '#00BEE8', '#29ABE2',
  ];

  /**
   * Initializes the sorted list of section letters on component load.
   */
  ngOnInit(): void {
    this.letters = this.getSectionLetters(this.contacts);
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
}
