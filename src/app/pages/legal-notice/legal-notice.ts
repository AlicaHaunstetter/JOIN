import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-legal-notice',
  styleUrl: './legal-notice.scss',
  templateUrl: './legal-notice.html',
})
export class LegalNotice {
  scrollToGerman(event: Event): void {
    event.preventDefault();
    document.getElementById('de')?.scrollIntoView({ behavior: 'smooth' });
  }
}
