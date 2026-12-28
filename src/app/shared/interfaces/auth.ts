/**
 * Values of the login form.
 */
export interface LoginFormValues {
  email: string;
  password: string;
}

/**
 * Values of the sign-up form.
 */
export interface SignUpFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  privacyAccepted: boolean;
}
