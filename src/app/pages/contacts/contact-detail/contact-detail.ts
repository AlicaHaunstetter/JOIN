import { Component, computed, inject, input } from '@angular/core';
import { ContactsService } from '../../../shared/services/contactsService';
import { Router, RouterLink } from '@angular/router';
import { EditContact } from '../edit-contact/edit-contact';

/**
 * Displays detailed information for a selected contact with edit and delete actions.
 */
@Component({
  imports: [RouterLink, EditContact],
  selector: 'app-contact-detail',
  styleUrl: './contact-detail.scss',
  templateUrl: './contact-detail.html',
})
export class ContactDetail {
  contactService = inject(ContactsService);
  router = inject(Router);
  id = input<string>();

  isEditOpen = false;
  isMenuOpen = false;

  contact = computed(() => this.contactService.contacts().find((c) => c.id === Number(this.id())));
  contactList = computed(() => {
    const contact = this.contact();
    return contact ? [contact] : [];
  });

  /**
   * Opens the edit contact modal and closes the mobile menu.
   */
  openEdit(): void {
    this.isMenuOpen = false;
    this.isEditOpen = true;
  }

  /**
   * Closes the edit contact modal.
   */
  closeEdit(): void {
    this.isEditOpen = false;
  }

  /**
   * Toggles the mobile action menu.
   */
  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  /**
   * Reloads contacts from Supabase after a contact is updated.
   */
  async onSaved(): Promise<void> {
    this.isEditOpen = false;
    const updated = await this.contactService.readRows();
    this.contactService.contacts.set(updated);
  }

  /**
   * Deletes the current contact and navigates back to the contacts list.
   */
  async onDeleteClick(id: number): Promise<void> {
    this.isMenuOpen = false;
    const ok = await this.contactService.deleteContact(id);
    if (ok) {
      await this.onDeleted();
    }
  }

  /**
   * Reloads contacts and returns to the contacts list after deletion.
   */
  async onDeleted(): Promise<void> {
    this.isEditOpen = false;
    const updated = await this.contactService.readRows();
    this.contactService.contacts.set(updated);
    this.router.navigate(['/contacts']);
  }
}
