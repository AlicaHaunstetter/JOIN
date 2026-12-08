import { Component, effect, inject, model, signal } from '@angular/core';
import { form, FormField, required, pattern } from '@angular/forms/signals';
import { NewContact } from '../../../shared/interfaces/contact';
import { ContactsService } from '../../../shared/services/contactsService';
import { Router } from '@angular/router';
import { ToastService } from '../../../shared/services/toast-service';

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
  contactForm = form(this.contactModel, (schemaPath) => {
    required(schemaPath.name, { message: 'Name is required' });
    pattern(schemaPath.name, /^\s*[\p{L}'-]+(\s+[\p{L}'-]+)+\s*$/u, { message: 'Please enter first and last name (letters only)' });

    required(schemaPath.email, { message: 'Email is required' });
    pattern(schemaPath.email, /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, { message: 'Please enter a valid email address' });

    required(schemaPath.phone, { message: 'Phone is required' });
    pattern(schemaPath.phone, /^\+?[0-9]+$/, { message: 'Phone may only contain numbers (optionally starting with +)' });
  });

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

    if (this.contactForm().invalid()) return;

    const formData = this.contactModel();

    const contactToSave = {
      ...formData,
      name: formData.name.trim().replace(/\s+/g, ' '),
      email: formData.email.trim().toLowerCase(),
    }

    const saved = await this.contactService.addContact(contactToSave);

    if (!saved || saved.length === 0) {
      console.error("Contact could not be saved");
      return;
    }

    this.open.set(false);
    this.router.navigate(["/contacts", saved[0].id]);

    this.toastService.show("Contact successfully created");
  }
}