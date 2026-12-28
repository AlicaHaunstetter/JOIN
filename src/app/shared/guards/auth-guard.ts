import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';

/**
 * Lets only logged-in users (and guests) open the page.
 * Asks Supabase for the current user and redirects to the login page if there is none.
 * @returns True if a user is logged in, otherwise a redirect to /login.
 */
export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.getUser().then(({ data: { user } }) => {
    if (user) {
      return true;
    } else {
      return router.createUrlTree(['/login']);
    }
  });
};