import { Service } from '@angular/core';
import { createClient } from '@supabase/supabase-js';

@Service()
export class ContactsService {

    supabase = createClient('https://skhybraqiipslqrmlsbb.supabase.co', 'sb_publishable_fDF5jGWHCCGVBMLtnw0UNQ_BAWa81qw');

    async readRows() {
        let { data: users, error } = await this.supabase
        .from('users')
        .select('*')
        .order('firstname', {ascending: true})
          

            console.log('data:', users);
            console.log('error:', error);
            return users ?? [];
    }
}
