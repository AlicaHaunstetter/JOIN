import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth-service';
import { PrivacyPolicy } from '../privacy-policy/privacy-policy';

/**
 * Login page with email and password.
 */
@Component({
  imports: [FormsModule, PrivacyPolicy],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login {
  authService = inject(AuthService);
  router = inject(Router);

  email = '';
  password = '';

  /**
   * Logs the user in and opens the summary page on success.
   */
  async onSubmit() {
    const error = await this.authService.logIn(this.email, this.password);
    if (error) {
      console.error(error);
      return;
    }
    this.router.navigate(['/summary']);
  }
}