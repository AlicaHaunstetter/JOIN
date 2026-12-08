import { Component, effect, inject, input, model, output, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { Contact, NewContact } from '../../../shared/interfaces/contact';
import { ContactsService } from '../../../shared/services/contactsService';
import { ToastService } from '../../../shared/services/toast-service';
import { contactSchema, normalizeContact } from '../../../shared/validators/contact-schema';

/**
 * Modal form for editing an existing contact.
 */
@Component({
  imports: [FormField],
  selector: 'app-edit-contact',
  styleUrls: ['../contact-form/contact-form.scss', './edit-contact.scss'],
  templateUrl: './edit-contact.html',
})
export class EditContact {
  contactService = inject(ContactsService);
  toastService = inject(ToastService);

  /** Contact that is edited. */
  contact = input.required<Contact>();

  /** Whether the modal is open (two-way bound with the parent). */
  open = model(false);

  /** Emitted when the delete button is clicked. */
  deleteClicked = output<void>();

  /** Current values of the form fields. */
  contactModel = signal<NewContact>({
    name: "",
    email: "",
    phone: ""
  });

  /** Signal form with the same validation rules as the add form. */
  contactForm = form(this.contactModel, contactSchema);

  /** Whether the contact is being saved. */
  isSaving = signal(false);

  /**
   * Fills the form whenever the modal is opened.
   */
  constructor() {
    effect(() => {
      if (this.open()) {
        this.fillForm();
      }
    });
  }

  /**
   * Sets the current values of the contact and clears the touched/dirty state.
   */
  fillForm() {
    const { name, email, phone } = this.contact();
    this.contactModel.set({ name, email, phone });

    this.contactForm().reset();
  }

  /**
   * Saves the changed contact, closes the modal and shows a toast.
   * @param event - Submit event of the form.
   */
  async onSubmit(event: Event) {
    event.preventDefault();

    if (this.contactForm().invalid() || this.isSaving()) return;

    this.isSaving.set(true);
    const saved = await this.contactService.updateContact(this.contact().id, normalizeContact(this.contactModel()));
    this.isSaving.set(false);

    if (!saved || saved.length === 0) {
      this.toastService.show("Failed to update contact");
      return;
    }

    this.open.set(false);
    this.toastService.show("Contact successfully updated");
  }
}
