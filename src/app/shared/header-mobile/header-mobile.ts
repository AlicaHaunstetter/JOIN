import { Component, ElementRef, inject } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-header-mobile',
  styleUrl: './header-mobile.scss',
  templateUrl: './header-mobile.html',
  host: { '(document:click)': 'onDocumentClick($event)' }
})
export class HeaderMobile {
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
