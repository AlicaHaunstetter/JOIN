import { Service } from '@angular/core';

/**
 * Remembers that the user has just logged in,
 * so that the summary page shows the greeting only once.
 */
@Service()
export class GreetingService {
  private pending = false;

  /** Marks that the next summary page should show the greeting. */
  request() {
    this.pending = true;
  }

  /**
   * Tells if the greeting is due and resets the mark.
   * @returns True once after a login, otherwise false.
   */
  consume() {
    const due = this.pending;
    this.pending = false;
    return due;
  }
}
