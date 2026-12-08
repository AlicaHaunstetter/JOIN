import { Service, signal } from '@angular/core';

/**
 * Shows short success messages (toasts).
 */
@Service()
export class ToastService {
    /** Text of the current toast. */
    message = signal("");

    /** Whether the toast is visible. */
    visible = signal(false);

    /**
     * Shows a toast for 2 seconds.
     * @param text - Message to display.
     */
    show(text: string) {
        this.message.set(text);
        this.visible.set(true);

        setTimeout(() => {
            this.visible.set(false);
            setTimeout(() => this.message.set(""), 300);
        }, 2000);
    }
}
