import { Component, output, signal } from '@angular/core';
import { TaskForm } from '../../../shared/task-form/task-form';

@Component({
  imports: [TaskForm],
  selector: 'app-add-task-overlay',
  styleUrl: './add-task-overlay.scss',
  templateUrl: './add-task-overlay.html',
})
export class AddTaskOverlay {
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
