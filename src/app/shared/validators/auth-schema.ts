import { minLength, pattern, required, schema, validate } from '@angular/forms/signals';
import { LoginFormValues, SignUpFormValues } from '../interfaces/auth';

/**
 * Validation rules for the login form.
 */
export const loginSchema = schema<LoginFormValues>((schemaPath) => {
  required(schemaPath.email, { message: 'Email is required' });
  pattern(schemaPath.email, /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, { message: 'Please enter a valid email address' });

  required(schemaPath.password, { message: 'Password is required' });
});

/**
 * Validation rules for the sign-up form.
 * Name and email use the same patterns as the contact form.
 */
export const signUpSchema = schema<SignUpFormValues>((schemaPath) => {
  required(schemaPath.name, { message: 'Name is required' });
  pattern(schemaPath.name, /^\s*[\p{L}'-]+(\s+[\p{L}'-]+)+\s*$/u, { message: 'Please enter first and last name (letters only)' });

  required(schemaPath.email, { message: 'Email is required' });
  pattern(schemaPath.email, /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, { message: 'Please enter a valid email address' });

  required(schemaPath.password, { message: 'Password is required' });
  minLength(schemaPath.password, 6, { message: 'Password must be at least 6 characters' });

  validate(schemaPath.confirmPassword, ({ value, valueOf }) => {
    if (value() === valueOf(schemaPath.password)) {
      return null;
    }
    return { kind: 'password-mismatch', message: 'Your passwords dont match. Please try again' };
  });

  validate(schemaPath.privacyAccepted, ({ value }) => {
    if (value()) {
      return null;
    }
    return { kind: 'privacy', message: 'Please accept the privacy policy' };
  });
});
