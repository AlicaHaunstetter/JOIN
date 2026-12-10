import { Service } from '@angular/core';
import { createClient } from '@supabase/supabase-js';

/**
 * Creates the one Supabase client that all services share.
 */
@Service()
export class SupabaseService {
  client = createClient(
    'https://skhybraqiipslqrmlsbb.supabase.co',
    'sb_publishable_fDF5jGWHCCGVBMLtnw0UNQ_BAWa81qw',
  );
}
