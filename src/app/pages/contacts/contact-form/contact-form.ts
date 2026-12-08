import { Component, effect, inject, model, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { NewContact } from '../../../shared/interfaces/contact';
import { ContactsService } from '../../../shared/services/contactsService';
import { Router } from '@angular/router';
import { ToastService } from '../../../shared/services/toast-service';
import { contactSchema, normalizeContact } from '../../../shared/validators/contact-schema';

/**
 * Modal form for creating a new contact.
 */
@Component({
  imports: [FormField],
  selector: 'app-contact-form',
  styleUrl: './contact-form.scss',
  templateUrl: './contact-form.html',
})
export class ContactForm {

  contactService = inject(ContactsService);
  router = inject(Router);
  toastService = inject(ToastService);

  /** Whether the modal is open (two-way bound with the parent). */
  open = model(false);

  /** Current values of the form fields. */
  contactModel = signal<NewContact>({
    name: "",
    email: "",
    phone: ""
  });

  /** Signal form with the validation rules for all fields. */
  contactForm = form(this.contactModel, contactSchema);

  /** Whether the contact is being saved. */
  isSaving = signal(false);

  /**
   * Resets the form whenever the modal is closed.
   */
  constructor() {
    effect(() => {
      if (!this.open()) {
        this.resetForm();
      }
    });
  }

  /**
   * Clears all field values and the touched/dirty state.
   */
  resetForm() {
    this.contactModel.set({
      name: "",
      email: "",
      phone: "",
    });

    this.contactForm().reset();
  }

  /**
   * Saves the new contact, closes the modal, opens its detail view and shows a success toast.
   * @param event - Submit event of the form.
   */
  async onSubmit(event: Event) {
    event.preventDefault();

    if (this.contactForm().invalid() || this.isSaving()) return;

    this.isSaving.set(true);
    const saved = await this.contactService.addContact(normalizeContact(this.contactModel()));
    this.isSaving.set(false);

    if (!saved || saved.length === 0) {
      console.error("Contact could not be saved");
      return;
    }

    this.open.set(false);
    this.router.navigate(["/contacts", saved[0].id]);

    this.toastService.show("Contact successfully created");
  }
}