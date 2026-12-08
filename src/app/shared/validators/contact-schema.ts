import { pattern, required, schema } from '@angular/forms/signals';
import { NewContact } from '../interfaces/contact';

/**
 * Validation rules for the add and edit contact forms.
 */
export const contactSchema = schema<NewContact>((schemaPath) => {
    required(schemaPath.name, { message: 'Name is required' });
    pattern(schemaPath.name, /^\s*[\p{L}'-]+(\s+[\p{L}'-]+)+\s*$/u, { message: 'Please enter first and last name (letters only)' });

    required(schemaPath.email, { message: 'Email is required' });
    pattern(schemaPath.email, /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, { message: 'Please enter a valid email address' });

    required(schemaPath.phone, { message: 'Phone is required' });
    pattern(schemaPath.phone, /^\+?[0-9]+$/, { message: 'Phone may only contain numbers (optionally starting with +)' });
});

/**
 * Cleans up the form values before saving.
 * @param contact - Values from the form.
 * @returns Contact with trimmed name and lowercase email.
 */
export function normalizeContact(contact: NewContact): NewContact {
    return {
        ...contact,
        name: contact.name.trim().replace(/\s+/g, ' '),
        email: contact.email.trim().toLowerCase(),
    };
}