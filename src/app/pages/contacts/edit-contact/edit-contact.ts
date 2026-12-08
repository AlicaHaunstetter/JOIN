import { Component, inject, input, OnInit, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ContactsService } from '../../../shared/services/contactsService';
import { Contact } from '../../../shared/interfaces/contact';

/**
 * Modal component for editing or deleting an existing contact.
 */
@Component({
  imports: [FormsModule],
  selector: 'app-edit-contact',
  styleUrl: './edit-contact.scss',
  templateUrl: './edit-contact.html',
})
export class EditContact implements OnInit {
  contactService = inject(ContactsService);

  contact = input.required<Contact>();
  closed = output<void>();
  saved = output<void>();
  deleted = output<void>();

  name = '';
  email = '';
  phone = '';

  nameError = '';
  emailError = '';
  phoneError = '';
  isLoading = false;
  toastMessage = '';

  /**
   * Initializes form fields with the selected contact's current values.
   */
  ngOnInit(): void {
    const current = this.contact();
    this.name = current.name;
    this.email = current.email;
    this.phone = current.phone ?? '';
  }

  /**
   * Validates all form fields and sets error messages if invalid.
   * @returns True if all fields are valid, false otherwise.
   */
  validateForm(): boolean {
    this.nameError = this.name.trim() ? '' : 'Name is required.';
    this.emailError = this.isValidEmail(this.email) ? '' : 'Please enter a valid email.';
    this.phoneError = this.phone.trim() ? '' : 'Phone number is required.';
    return !this.nameError && !this.emailError && !this.phoneError;
  }

  /**
   * Checks whether an email string has a basic valid format.
   * @param value - Email string to check.
   * @returns True if valid, false otherwise.
   */
  isValidEmail(value: string): boolean {
    const trimmed = value.trim();
    return trimmed.includes('@') && trimmed.includes('.');
  }

  /**
   * Saves the updated contact to Supabase if validation passes.
   */
  async onSave(): Promise<void> {
    if (!this.validateForm() || this.isLoading) return;
    this.isLoading = true;
    const ok = await this.contactService.updateContact(
      this.contact().id, this.name.trim(), this.email.trim(), this.phone.trim()
    );
    this.isLoading = false;
    this.handleSaveResult(ok);
  }

  /**
   * Handles the result of the update request.
   * @param ok - Whether the update succeeded.
   */
  handleSaveResult(ok: boolean): void {
    if (ok) {
      this.showToast('Contact updated successfully');
      this.saved.emit();
    } else {
      this.showToast('Failed to update contact');
    }
  }

  /**
   * Deletes the current contact from Supabase.
   */
  async onDelete(): Promise<void> {
    if (this.isLoading) return;
    this.isLoading = true;
    const ok = await this.contactService.deleteContact(this.contact().id);
    this.isLoading = false;
    this.handleDeleteResult(ok);
  }

  /**
   * Handles the result of the delete request.
   * @param ok - Whether the deletion succeeded.
   */
  handleDeleteResult(ok: boolean): void {
    if (ok) {
      this.showToast('Contact deleted');
      this.deleted.emit();
    } else {
      this.showToast('Failed to delete contact');
    }
  }

  /**
   * Displays a temporary toast message for 2 seconds.
   * @param message - Text to display in the toast.
   */
  showToast(message: string): void {
    this.toastMessage = message;
    setTimeout(() => {
      this.toastMessage = '';
    }, 2000);
  }

  /**
   * Closes the edit contact modal.
   */
  onClose(): void {
    if (!this.isLoading) {
      this.closed.emit();
    }
  }
}
