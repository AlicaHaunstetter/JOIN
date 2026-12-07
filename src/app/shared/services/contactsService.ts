import { Service } from '@angular/core';
import { createClient } from '@supabase/supabase-js';

@Service()
export class ContactsService {

    supabase = createClient('https://skhybraqiipslqrmlsbb.supabase.co', 'sb_publishable_fDF5jGWHCCGVBMLtnw0UNQ_BAWa81qw');

    /**
     * Fetches all contacts from Supabase ordered by first name.
     * @returns Array of contact records.
     */
    async readRows() {
        const { data: users } = await this.supabase
            .from('users')
            .select('*')
            .order('firstname', { ascending: true });

        return users ?? [];
    }

    /**
     * Updates an existing contact in Supabase by ID.
     * @param id Contact ID.
     * @param firstname Updated first name.
     * @param lastname Updated last name.
     * @param email Updated email address.
     * @param phone Updated phone number.
     * @returns True if the update succeeded, false otherwise.
     */
    async updateContact(
        id: number, firstname: string, lastname: string, email: string, phone: string
    ): Promise<boolean> {
        const { error } = await this.supabase
            .from('users')
            .update({ firstname, lastname, email, phone })
            .eq('id', id);

        return !error;
    }

    /**
     * Deletes a contact from Supabase by ID.
     * @param id Contact ID.
     * @returns True if the deletion succeeded, false otherwise.
     */
    async deleteContact(id: number): Promise<boolean> {
        const { error } = await this.supabase
            .from('users')
            .delete()
            .eq('id', id);

        return !error;
    }
}
