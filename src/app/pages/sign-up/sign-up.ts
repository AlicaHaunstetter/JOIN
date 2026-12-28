import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../shared/services/auth-service';
import { Router, RouterLink } from '@angular/router';
import { SignUpFormValues } from '../../shared/interfaces/auth';
import { form, FormField } from '@angular/forms/signals';
import { signUpSchema } from '../../shared/validators/auth-schema';

/**
 * Sign-up page with name, email, password and privacy policy checkbox.
 */
@Component({
  imports: [FormsModule, FormField, RouterLink],
  selector: 'app-sign-up',
  styleUrl: './sign-up.scss',
  templateUrl: './sign-up.html',
})
export class SignUp {

  authService = inject(AuthService);
  router = inject(Router);

  /** Current values of the sign-up form fields. */
  signUpModel = signal<SignUpFormValues>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    privacyAccepted: false
  })

  /** Signal form with the validation rules for all sign-up fields. */
  signUpForm = form(this.signUpModel, signUpSchema);

  /** Whether the password is shown in plain text. */
  showPassword = signal(false);

  /** Whether the confirm password is shown in plain text. */
  showConfirmPassword = signal(false);

  /**
   * Registers the new user and opens the summary page on success.
   * @param event - Submit event of the form, to stop the page reload.
   */
  async onSubmit(event: Event) {
    event.preventDefault();
    if (this.signUpForm().invalid()) return;

    const { name, email, password} = this.signUpModel();
    const error = await this.authService.signUp(email, password, name);
    if (error) {
      console.error(error);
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
   * Shows or hides the confirm password in plain text.
   */
  toggleConfirmPassword() {
    this.showConfirmPassword.update((show) => !show);
  }
}
