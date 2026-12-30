import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../shared/services/auth-service';
import { GreetingService } from '../../shared/services/greeting-service';
import { form, FormField } from '@angular/forms/signals';
import { LoginFormValues } from '../../shared/interfaces/auth';
import { loginSchema } from '../../shared/validators/auth-schema';

/** Whether the start animation already ran since the app was opened. */
let introPlayed = false;

/**
 * Login page with email and password.
 */
@Component({
  imports: [ RouterLink, FormField ],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  authService = inject(AuthService);
  router = inject(Router);
  greetingService = inject(GreetingService);

  /** Whether the start animation is shown: only the first time the login opens. */
  showIntro = !introPlayed;

  /** Current values of the login form fields. */
  loginModel = signal<LoginFormValues>({
    email: "",
    password: "",
  });

  /** Signal form with the validation rules for email and password. */
  loginForm = form(this.loginModel, loginSchema);

  /** Whether the password is shown in plain text. */
  showPassword = signal(false);

  /** Error message after a failed login, empty if there is none. */
  loginError = signal('');

  /** Whether a login is running, to block a second click. */
  submitting = signal(false);

  /**
   * Remembers that the start animation ran, so it is not shown again
   * when coming back to the login, e.g. from the sign-up page.
   */
  constructor() {
    introPlayed = true;
  }

  /**
   * Logs the user in and opens the summary page on success.
   * On wrong credentials it shows an error message and clears the form.
   * @param event - Submit event of the form, to stop the page reload.
   */
  async onSubmit(event: Event) {
    event.preventDefault();
    if (this.loginForm().invalid() || this.submitting()) return;

    this.submitting.set(true);
    const { email, password } = this.loginModel();
    const error = await this.authService.logIn(email, password);
    if (error) {
      this.showLoginError(error.code);
      return;
    }
    this.greetingService.request();
    this.router.navigate(['/summary']);
  }

  /**
   * Shows the matching error message, clears the form and unlocks the buttons again.
   * @param code - Error code from Supabase, e.g. "invalid_credentials".
   */
  showLoginError(code?: string) {
    this.loginError.set(
      code === 'invalid_credentials'
        ? 'Check your email and password. Please try again.'
        : 'Login failed. Please try again later.'
    );
    this.loginModel.set({ email: '', password: '' });
    this.loginForm().reset();
    this.submitting.set(false);
  }

  /**
   * Shows or hides the password in plain text.
   */
  togglePassword() {
    this.showPassword.update((show) => !show);
  }

  /**
   * Logs in as a guest and opens the summary page on success.
   */
  async logInAsGuest() {
    if (this.submitting()) return;

    this.submitting.set(true);
    const error = await this.authService.logInAsGuest();
    if (error) {
      this.loginError.set('Guest login failed. Please try again later.');
      this.submitting.set(false);
      return;
    }
    this.greetingService.request();
    this.router.navigate(['/summary']);
  }
}