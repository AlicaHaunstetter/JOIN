import { Routes } from '@angular/router';
import { Summary } from './pages/summary/summary';
import { AddTask } from './pages/add-task/add-task';
import { Board } from './pages/board/board';
import { Contacts } from './pages/contacts/contacts';
import { ContactDetail } from './pages/contacts/contact-detail/contact-detail';
import { PrivacyPolicy } from './pages/privacy-policy/privacy-policy';
import { LegalNotice } from './pages/legal-notice/legal-notice';
import { MainLayout } from './shared/main-layout/main-layout';
import { Login } from './pages/login/login';
import { SignUp } from './pages/sign-up/sign-up';
import { authGuard } from './shared/guards/auth-guard';
import { Help } from './pages/help/help';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'sign-up', component: SignUp },
  {
    path: '',
    component: MainLayout,
    canActivate: [authGuard],
    children: [
      { path: 'summary', component: Summary },
      { path: 'add-task', component: AddTask },
      { path: 'board', component: Board },
      {
        path: 'contacts',
        component: Contacts,
        children: [{ path: ':id', component: ContactDetail }],
      },
      { path: 'help', component: Help },
    ],
  },
  {
    path: '',
    component: MainLayout,
    children: [
      { path: 'privacy-policy', component: PrivacyPolicy },
      { path: 'legal-notice', component: LegalNotice },
    ],
  },
];
