import { Service, signal } from '@angular/core';
import { createClient } from '@supabase/supabase-js';
import { Contact, NewContact } from '../interfaces/contact';

/**
 * Loads and stores contacts from Supabase.
 */
@Service()
export class ContactsService {

    supabase = createClient(
        'https://skhybraqiipslqrmlsbb.supabase.co',
        'sb_publishable_fDF5jGWHCCGVBMLtnw0UNQ_BAWa81qw',
    );

    /** All loaded contacts. */
    contacts = signal<Contact[]>([]);

    /** Colors used for the avatar badges. */
    avatarColors: string[] = [
        '#FF7A00',
        '#9327FF',
        '#6E52FF',
        '#FC71FF',
        '#FFBB2B',
        '#1FD7C1',
        '#462F8A',
        '#FF4646',
        '#00BEE8',
        '#29ABE2',
    ];

    /**
     * Returns the initials of the first and last word of the name.
     * @param contact - Target contact.
     * @returns One or two uppercase letters.
     */
    getInitials(contact: Contact): string {
        const parts = contact.name.trim().split(/\s+/);
        const first = parts[0].charAt(0).toUpperCase();
        if (parts.length === 1) {
            return first;
        }
        const last = parts[parts.length - 1].charAt(0).toUpperCase();
        return first + last;
    }

    /**
     * Returns a fixed avatar color based on the contact id.
     * @param contact - Target contact.
     * @returns Hex color string.
     */
    getAvatarColor(contact: Contact): string {
        const index = contact.id % this.avatarColors.length;
        return this.avatarColors[index];
    }

    /**
     * Loads all contacts sorted by name into the contacts signal.
     */
    async loadContacts() {
        const { data, error } = await this.supabase
            .from('users')
            .select('*')
            .order('name', { ascending: true });

        if (error) console.error(error);
        this.contacts.set(data ?? []);
    }

    /**
     * Saves a new contact and adds it to the contacts signal.
     * @param contact - Contact data without id.
     * @returns Array with the saved contact (incl. id) or null on error.
     */
    async addContact(contact: NewContact) {
        const { data, error } = await this.supabase
            .from('users')
            .insert(contact)
            .select();

        if (error) console.error(error);
        if (data) {
            this.contacts.update(list => [...list, ...data]);
        }

        return data;
    }

    /**
     * Saves the changed values of a contact and updates it in the contacts signal.
     * @param id - Id of the contact.
     * @param contact - New values without id.
     * @returns Array with the updated contact or null on error.
     */
    async updateContact(id: number, contact: NewContact) {
        const { data, error } = await this.supabase
            .from('users')
            .update(contact)
            .eq('id', id)
            .select();

        if (error) console.error(error);
        if (data && data.length > 0) {
            this.contacts.update(list => list.map(c => c.id === id ? data[0] : c));
        }

        return data;
    }

    /**
     * Deletes a contact and removes it from the contacts signal.
     * @param id - Id of the contact.
     * @returns Array with the deleted contact or null on error.
     */
    async deleteContact(id: number) {
        const { data, error } = await this.supabase
            .from('users')
            .delete()
            .eq('id', id)
            .select();

        if (error) console.error(error);
        if (data && data.length > 0) {
            this.contacts.update(list => list.filter(c => c.id !== id));
        }

        return data;
    }
}
