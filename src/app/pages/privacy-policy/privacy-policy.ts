import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-privacy-policy',
  styleUrl: './privacy-policy.scss',
  templateUrl: './privacy-policy.html',
})
export class PrivacyPolicy {
  scrollToGerman(event: Event): void {
    event.preventDefault();
    document.getElementById('de')?.scrollIntoView({ behavior: 'smooth' });
  }
}
