import { Component, input, output, signal } from '@angular/core';
import { Task } from '../../../../shared/interfaces/task';

/**
 * Overlay showing all details of a task.
 */
@Component({
  imports: [],
  selector: 'app-task-detail',
  styleUrl: './task-detail.scss',
  templateUrl: './task-detail.html',
})
export class TaskDetail {

  task =  input.required<Task>();

  /** Emitted when the overlay has finished closing. */
  closed = output<void>();

  /** True while the slide-out animation runs. */
  isClosing = signal(false);

  /**
   * Starts the slide-out animation.
   */
  close(): void {
    this.isClosing.set(true);
  }

  /**
   * Tells the board to remove the overlay once the slide-out has finished.
   * @param event - Animation event of the overlay card.
   */
  onAnimationEnd(event: AnimationEvent): void {
    if (event.target !== event.currentTarget) {
      return;
    }
    if (this.isClosing()) {
      this.closed.emit();
    }
  }
}
