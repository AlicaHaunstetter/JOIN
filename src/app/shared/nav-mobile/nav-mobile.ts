import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../services/auth-service';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-nav-mobile',
  styleUrl: './nav-mobile.scss',
  templateUrl: './nav-mobile.html',
})
export class NavMobile {
  private authService = inject(AuthService);

  /** True if somebody is logged in (user or guest). */
  isLoggedIn = computed(() => this.authService.user() !== null);
}
