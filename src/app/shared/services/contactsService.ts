import { Service, signal } from '@angular/core';
import { Contact } from '../../shared/interfaces/contact';
import { createClient } from '@supabase/supabase-js';
import { NewContact } from '../interfaces/contact';

@Service()
export class ContactsService {
  supabase = createClient(
    'https://skhybraqiipslqrmlsbb.supabase.co',
    'sb_publishable_fDF5jGWHCCGVBMLtnw0UNQ_BAWa81qw',
  );
  contacts = signal<Contact[]>([]);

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

  getInitials(contact: Contact): string {
    const first = contact.firstname.charAt(0).toUpperCase();
    const last = contact.lastname.charAt(0).toUpperCase();
    return first + last;
  }

  getAvatarColor(contact: Contact): string {
    const index = contact.id % this.avatarColors.length;
    return this.avatarColors[index];
  }

  async readRows() {
    let { data: users, error } = await this.supabase
      .from('users')
      .select('*')
      .order('firstname', { ascending: true });

            console.log('data:', users);
            console.log('error:', error);
            return users ?? [];
    }

     async addContact(contact: NewContact) {
        const { data, error } = await this.supabase
            .from('users')
            .insert(contact)
            .select();

            return data;
    }
}
