import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-nav-mobile',
  styleUrl: './nav-mobile.scss',
  templateUrl: './nav-mobile.html',
})
export class NavMobile {
  // TODO(AUTH): Platzhalter. Nach Michelles Merge: eingeloggt = authService.user() !== null.
  /** True if somebody is logged in (user or guest). */
  isLoggedIn = signal(true);
}
