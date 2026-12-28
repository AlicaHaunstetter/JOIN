import { Component, ElementRef, computed, inject, signal } from '@angular/core';
import { getInitials } from '../utils/initials';
import { RouterLink, RouterLinkActive } from '@angular/router';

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

  // TODO(AUTH): Platzhalter. Nach Michelles Merge ersetzen durch den AuthService
  // (eingeloggt = authService.user() !== null, Name = authService.userName).
  /** True if somebody is logged in (user or guest). */
  isLoggedIn = signal(true);

  /** Full name of the logged-in user. null = guest. */
  userName = signal<string | null>(null);

  /** Letters in the user icon: initials of the name, "G" for guests. */
  initials = computed(() => {
    const name = this.userName();
    return name ? getInitials(name) : 'G';
  });

  private elementRef = inject(ElementRef);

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
   * Logs the user out and closes the menu.
   */
  logOut() {
    // TODO(AUTH): Platzhalter. Nach Michelles Merge hier authService.logOut() aufrufen
    // (und danach zum Login weiterleiten, falls das nicht der AuthService macht).
    this.closeMenu();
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
