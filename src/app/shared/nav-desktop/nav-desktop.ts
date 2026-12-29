import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../services/auth-service';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-nav-desktop',
  styleUrl: './nav-desktop.scss',
  templateUrl: './nav-desktop.html',
})
export class NavDesktop {
  private authService = inject(AuthService);

  /** True if somebody is logged in (user or guest). */
  isLoggedIn = computed(() => this.authService.user() !== null);
}
