import { Component, effect, inject, model, signal } from '@angular/core';
import { form, FormField, required, email, minLength, pattern } from '@angular/forms/signals';
import { NewContact } from '../../../shared/interfaces/contact';
import { ContactsService } from '../../../shared/services/contactsService';
import { Router } from '@angular/router';


@Component({
  imports: [FormField],
  selector: 'app-contact-form',
  styleUrl: './contact-form.scss',
  templateUrl: './contact-form.html',
})
export class ContactForm {

  contactService = inject(ContactsService);
  router = inject(Router);

  open = model(false);

  contactModel = signal<NewContact>({
    firstname: "",
    lastname: "",
    email: "",
    phone: ""
  });

  contactForm = form(this.contactModel, (schemaPath) => {
    required(schemaPath.firstname, { message: 'Firstname is required' });
    minLength(schemaPath.firstname, 3, { message: 'Firstname must be at least 3 characters long' });
    pattern(schemaPath.firstname, /^[\p{L}\s'-]+$/u, { message: 'Firstname may only contain letters' });

    required(schemaPath.lastname, { message: 'Lastname is required' });
    minLength(schemaPath.lastname, 3, { message: 'Lastname must be at least 3 characters long' });
    pattern(schemaPath.lastname, /^[\p{L}\s'-]+$/u, { message: 'Lastname may only contain letters' });

    required(schemaPath.email, { message: 'Email is required' });
    pattern(schemaPath.email, /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, { message: 'Please enter a valid email address' });

    required(schemaPath.phone, { message: 'Phone is required' });
    pattern(schemaPath.phone, /^\+?[0-9]+$/, { message: 'Phone may only contain numbers (optionally starting with +)' });
  });

  constructor() {
    effect(() => {
      if (!this.open()) {
        this.resetForm();
      }
    });
  }

  resetForm() {
    this.contactModel.set({
      firstname: "",
      lastname: "",
      email: "",
      phone: "",
    });

    this.contactForm().reset(); // resets touched/dirty
  }

  async onSubmit(event: Event) {
    event.preventDefault();

    if (this.contactForm().invalid()) return;

      const formData = this.contactModel();

      const contactToSave = {
        ...formData,
        email: formData.email.trim().toLowerCase(),
      }
      
      await this.contactService.addContact(contactToSave);
      this.router.navigate([""]);
    
  }
}
