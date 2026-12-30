import { Component, ElementRef, computed, inject } from '@angular/core';
import { AuthService } from '../services/auth-service';
import { getInitials } from '../utils/initials';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-header-desktop',
  styleUrl: './header-desktop.scss',
  templateUrl: './header-desktop.html',
  host: { '(document:click)': 'onDocumentClick($event)' },
})
export class HeaderDesktop {
  /** Whether the user menu is open. */
  toggle = false;

  private elementRef = inject(ElementRef);
  private authService = inject(AuthService);
  private router = inject(Router);

  /** True if somebody is logged in (user or guest). */
  isLoggedIn = computed(() => this.authService.user() !== null);

  /** Letters in the user icon: initials of the name, "G" for "Guest". */
  initials = computed(() => getInitials(this.authService.userName()));

  /**
   * Opens or closes the user menu.
   */
  toggleMenu() {
    this.toggle = !this.toggle;
  }

  /**
   * Closes the user menu.
   */
  closeMenu() {
    this.toggle = false;
  }

  /**
   * Closes the menu, logs the user out and opens the login page.
   */
  async logOut() {
    this.closeMenu();
    await this.authService.logOut();
    this.router.navigate(['/login']);
  }

  /**
   * Closes the user menu when the user clicks outside of the header.
   * @param event - Click event of the document.
   */
  onDocumentClick(event: MouseEvent) {
    const clickedInside = this.elementRef.nativeElement.contains(event.target);
    if (!clickedInside) {
      this.toggle = false;
    }
  }
}
