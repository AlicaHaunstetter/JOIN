import { Component, computed, inject, input, signal } from '@angular/core';
import { ContactsService } from '../../../shared/services/contactsService';
import { Router, RouterLink } from '@angular/router';
import { EditContact } from '../edit-contact/edit-contact';
import { ToastService } from '../../../shared/services/toast-service';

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
  toastService = inject(ToastService);
  router = inject(Router);
  id = input<string>();

  /** Whether the edit modal is open. */
  isEditOpen = signal(false);

  /** Whether the mobile action menu is open. */
  isMenuOpen = signal(false);

  contact = computed(() => this.contactService.contacts().find((c) => c.id === Number(this.id())));
  contactList = computed(() => {
    const contact = this.contact();
    return contact ? [contact] : [];
  });

  /**
   * Opens the edit contact modal and closes the mobile menu.
   */
  openEdit(): void {
    this.isMenuOpen.set(false);
    this.isEditOpen.set(true);
  }

  /**
   * Toggles the mobile action menu.
   */
  toggleMenu(): void {
    this.isMenuOpen.update((open) => !open);
  }

  /**
   * Deletes the contact, returns to the contacts list and shows a toast.
   * @param id - Id of the contact.
   */
  async onDeleteClick(id: number): Promise<void> {
    this.isMenuOpen.set(false);

    const deleted = await this.contactService.deleteContact(id);

    if (!deleted || deleted.length === 0) {
      this.toastService.show('Failed to delete contact');
      return;
    }

    this.isEditOpen.set(false);
    this.router.navigate(['/contacts']);
    this.toastService.show('Contact deleted');
  }
}
