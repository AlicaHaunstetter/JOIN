import { Component, ElementRef, inject } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header-mobile',
  styleUrl: './header-mobile.scss',
  templateUrl: './header-mobile.html',
  host: { '(document:click)': 'onDocumentClick($event)' }
})
export class HeaderMobile {
  /** Whether the user menu is open. */
  toggle = false;
  private elementRef = inject(ElementRef);

  /**
   * Opens or closes the user menu.
   */
  toggleMenu() {
    this.toggle = !this.toggle;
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
