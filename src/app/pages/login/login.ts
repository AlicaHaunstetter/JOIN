import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../shared/services/auth-service';
import { PrivacyPolicy } from '../privacy-policy/privacy-policy';
import { form, FormField } from '@angular/forms/signals';
import { LoginFormValues } from '../../shared/interfaces/auth';
import { loginSchema } from '../../shared/validators/auth-schema';

/**
 * Login page with email and password.
 */
@Component({
  imports: [PrivacyPolicy, RouterLink, FormField],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  authService = inject(AuthService);
  router = inject(Router);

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

  /**
   * Logs the user in and opens the summary page on success.
   * On wrong credentials it shows an error message and clears the form.
   * @param event - Submit event of the form, to stop the page reload.
   */
  async onSubmit(event: Event) {
    event.preventDefault();
    if (this.loginForm().invalid()) return;

    const { email, password } = this.loginModel();
    const error = await this.authService.logIn(email, password);
    if (error) {
      this.loginError.set(
        error.code === 'invalid_credentials'
        ? 'Check your email and password. Please try again.'
        : 'Login failed. Please try again later.'
      );
      this.loginModel.set({ email: '', password: '' });
      this.loginForm().reset();
      return;
    }
    this.router.navigate(['/summary']);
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
    const error = await this.authService.logInAsGuest();
    if (error) {
      this.loginError.set('Guest login failed. Please try again later.');
      return;
    }
    this.router.navigate(['/summary']);
  }
}