import { Routes } from '@angular/router';
import { Contacts } from './pages/contacts/contacts';
import { ContactDetail } from './pages/contact-detail/contact-detail';

export const routes: Routes = [
  { path: 'contacts', component: Contacts, children: [{ path: ':id', component: ContactDetail }] },
  { path: 'contacts/:id', component: ContactDetail },
];
