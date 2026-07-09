import { Routes } from '@angular/router';
import { ContactsComponent } from './contacts/contacts.component';
import { ProfileComponent } from './profile/profile.component';

//export const routes: Routes = [];

export const routes: Routes = [
  { path: 'contacts', component: ContactsComponent, title: 'Contact Page' },           // Default landing view
  { path: 'profile', component: ProfileComponent, title: 'Profile' },      // Simple text-based route
  //{ path: 'user/:id', loadComponent: () => import('./user/user.component').then(m => m.UserComponent) }, // Dynamic & lazy-loaded route
  //{ path: '**', component: NotFoundComponent }                          // Wildcard fallback (404)
];