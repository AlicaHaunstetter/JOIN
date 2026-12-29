import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../shared/services/auth-service';
import { Router, RouterLink } from '@angular/router';
import { SignUpFormValues } from '../../shared/interfaces/auth';
import { form, FormField } from '@angular/forms/signals';
import { signUpSchema } from '../../shared/validators/auth-schema';
import { ContactsService } from '../../shared/services/contactsService';
import { normalizeContact } from '../../shared/validators/contact-schema';
import { ToastService } from '../../shared/services/toast-service';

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
  contactsService = inject(ContactsService);
  toastService = inject(ToastService);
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

  /** Error message after a failed sign-up, empty if there is none. */
  signUpError = signal('');

  /** Whether the sign-up is running, to block a second submit. */
  isSaving = signal(false);

  /**
   * Registers the new user and adds them to the contacts.
   * Then logs out again, shows a success toast and opens the login page after 2 seconds.
   * Shows an error message if the email is already registered.
   * @param event - Submit event of the form, to stop the page reload.
   */
  async onSubmit(event: Event) {
    event.preventDefault();
    if (this.signUpForm().invalid() || this.isSaving()) return;

    this.isSaving.set(true);
    const { name, email, password } = this.signUpModel();
    const error = await this.authService.signUp(email, password, name);
    if (error) {
      this.signUpError.set(
        error.code === 'user_already_exists'
        ? 'This email is already registered.'
        : 'Sign up failed. Please try again later.'
      );
      this.isSaving.set(false);
      return;
    }

    await this.contactsService.addContact(normalizeContact({name, email, phone: ''}));
    this.toastService.show("You Signed Up successfully");
    await this.authService.logOut();
    setTimeout(() => {
      this.router.navigate(['/login']);
    }, 2000);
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
