import { Component, inject } from '@angular/core';
import { Location } from '@angular/common';

/**
 * Help page with a step-by-step guide for Join.
 */
@Component({
  imports: [],
  selector: 'app-help',
  styleUrl: './help.scss',
  templateUrl: './help.html',
})
export class Help {
  private location = inject(Location);

  /**
   * Goes back to the page the user visited before.
   */
  goBack() {
    this.location.back();
  }
}
