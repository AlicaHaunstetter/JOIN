import { Component, computed, effect, inject, input, model, output, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';
import { Contact, NewContact } from '../../../shared/interfaces/contact';
import { ContactsService } from '../../../shared/services/contactsService';
import { Router } from '@angular/router';
import { ToastService } from '../../../shared/services/toast-service';
import { contactSchema, normalizeContact } from '../../../shared/validators/contact-schema';

/**
 * Modal form for creating a new contact or editing an existing one.
 * Without a contact it adds, with a contact it edits.
 */
@Component({
  imports: [FormField],
  selector: 'app-contact-form',
  styleUrl: './contact-form.scss',
  templateUrl: './contact-form.html',
  host: { '[class.edit]': 'isEdit()' },
})
export class ContactForm {

  contactService = inject(ContactsService);
  router = inject(Router);
  toastService = inject(ToastService);

  /** Whether the modal is open (two-way bound with the parent). */
  open = model(false);

  /** Contact that is edited. Empty when a new contact is added. */
  contact = input<Contact>();

  /** Emitted when the delete button is clicked (edit mode only). */
  deleteClicked = output<void>();

  /** Whether the form is in edit mode. */
  isEdit = computed(() => !!this.contact());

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
   * Fills the form when the edit modal is opened and resets it whenever the modal is closed.
   */
  constructor() {
    effect(() => {
      if (!this.open()) {
        this.resetForm();
      } else if (this.isEdit()) {
        this.fillForm();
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
   * Sets the current values of the edited contact and clears the touched/dirty state.
   */
  fillForm() {
    const contact = this.contact();
    if (!contact) return;

    this.contactModel.set({
      name: contact.name,
      email: contact.email,
      phone: contact.phone,
    });

    this.contactForm().reset();
  }

  /**
   * Adds or updates the contact, depending on the mode.
   * @param event - Submit event of the form.
   */
  async onSubmit(event: Event) {
    event.preventDefault();

    if (this.contactForm().invalid() || this.isSaving()) return;

    this.isSaving.set(true);
    if (this.isEdit()) {
      await this.updateContact();
    } else {
      await this.addContact();
    }
    this.isSaving.set(false);
  }

  /**
   * Saves the new contact, closes the modal, opens its detail view and shows a success toast.
   */
  async addContact() {
    const saved = await this.contactService.addContact(normalizeContact(this.contactModel()));

    if (!saved || saved.length === 0) {
      console.error("Contact could not be saved");
      return;
    }

    this.open.set(false);
    this.router.navigate(["/contacts", saved[0].id]);

    this.toastService.show("Contact successfully created");
  }

  /**
   * Saves the changed contact, closes the modal and shows a toast.
   */
  async updateContact() {
    const contact = this.contact();
    if (!contact) return;

    const saved = await this.contactService.updateContact(contact.id, normalizeContact(this.contactModel()));

    if (!saved || saved.length === 0) {
      this.toastService.show("Failed to update contact");
      return;
    }

    this.open.set(false);
    this.toastService.show("Contact successfully updated");
  }
}