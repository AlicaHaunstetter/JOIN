import { Component, ElementRef, inject } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header-desktop',
  styleUrl: './header-desktop.scss',
  templateUrl: './header-desktop.html',
  host: { '(document:click)': 'onDocumentClick($event)' },
})
export class HeaderDesktop {
  toggle = false;
  private elementRef = inject(ElementRef);

  toggleMenu() {
    this.toggle = !this.toggle;
  }

  onDocumentClick(event: MouseEvent) {
    const clickedInside = this.elementRef.nativeElement.contains(event.target);
    if (!clickedInside) {
      this.toggle = false;
    }
  }
}
