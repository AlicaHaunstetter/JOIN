import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-contact-detail',
  styleUrl: './contact-detail.scss',
  templateUrl: './contact-detail.html',
})
export class ContactDetail {
  id = input<string>();
}
