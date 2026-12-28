import { Routes } from '@angular/router';
import { Summary } from './pages/summary/summary';
import { AddTask } from './pages/add-task/add-task';
import { Board } from './pages/board/board';
import { Contacts } from './pages/contacts/contacts';
import { ContactDetail } from './pages/contacts/contact-detail/contact-detail';
import { PrivacyPolicy } from './pages/privacy-policy/privacy-policy';
import { LegalNotice } from './pages/legal-notice/legal-notice';
import { MainLayout } from './shared/main-layout/main-layout';
import { Help } from './pages/help/help';

export const routes: Routes = [
  // später hier: { path: 'login', component: Login }, { path: 'sign-up', component: SignUp }
  {
    path: '',
    component: MainLayout,
    children: [
      { path: '', redirectTo: 'summary', pathMatch: 'full' },
      { path: 'summary', component: Summary },
      { path: 'add-task', component: AddTask },
      { path: 'board', component: Board },
      {
        path: 'contacts',
        component: Contacts,
        children: [{ path: ':id', component: ContactDetail }],
      },
      { path: 'help', component: Help },
      { path: 'privacy-policy', component: PrivacyPolicy },
      { path: 'legal-notice', component: LegalNotice },
    ],
  },
];
