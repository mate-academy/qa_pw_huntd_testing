import { test, expect } from '@playwright/test';
import { BaseComponent } from './BaseComponent.js';

export class SignUpForm extends BaseComponent {
  constructor(page) {
    super(page);

    this.emailInput = page.getByRole('textbox', {
      name: 'Email',
      exact: true,
    });

    this.passwordInput = page.getByRole('textbox', {
      name: 'Password',
      exact: true,
    });

    this.repeatPasswordInput = page.getByRole('textbox', {
      name: 'Repeat password',
      exact: true,
    });

    this.createAccountButton = page.getByRole('button', {
      name: 'Create account',
      exact: true,
    });

    this.emailRequiredError = page.getByText('Email is required', {
      exact: true,
    });

    this.passwordRequiredError = page.getByText('Password is required', {
      exact: true,
    });

    this.repeatPasswordRequiredError = page.getByText(
      'Please repeat your password',
      { exact: true },
    );

    this.passwordMismatchError = page.getByText(
      'Please make sure your passwords match',
      { exact: true },
    );
  }

  async fillEmail(email) {
    await test.step('Fill email field', async () => {
      await this.emailInput.fill(email);
    });
  }

  async fillPassword(password) {
    await test.step('Fill password field', async () => {
      await this.passwordInput.fill(password);
    });
  }

  async fillRepeatPassword(password) {
    await test.step('Fill repeat password field', async () => {
      await this.repeatPasswordInput.fill(password);
    });
  }

  async clickCreateAccount() {
    await test.step('Click Create Account button', async () => {
      await this.createAccountButton.click();
    });
  }

  async fillForm(email, password, repeatPassword = password) {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.fillRepeatPassword(repeatPassword);
  }

  async signUp(email, password, repeatPassword = password) {
    await this.fillForm(email, password, repeatPassword);
    await this.clickCreateAccount();
  }

  async assertFormIsVisible() {
    await test.step('Verify Sign Up form is visible', async () => {
      await expect(this.emailInput).toBeVisible();
      await expect(this.passwordInput).toBeVisible();
      await expect(this.repeatPasswordInput).toBeVisible();
      await expect(this.createAccountButton).toBeVisible();
    });
  }

  async assertRequiredFieldsErrors() {
    await test.step('Verify required fields errors', async () => {
      await expect(this.emailRequiredError).toBeVisible();
      await expect(this.passwordRequiredError).toBeVisible();
      await expect(this.repeatPasswordRequiredError).toBeVisible();
    });
  }

  async assertInvalidEmail() {
    await test.step('Verify invalid email validation', async () => {
      await expect
        .poll(() =>
          this.emailInput.evaluate((input) => ({
            typeMismatch: input.validity.typeMismatch,
            valid: input.validity.valid,
          })),
        )
        .toEqual({
          typeMismatch: true,
          valid: false,
        });
    });
  }

  async assertPasswordsMismatch() {
    await test.step('Verify password mismatch error', async () => {
      await expect(this.passwordMismatchError).toBeVisible();
    });
  }

  async assertPasswordIsMasked() {
    await test.step('Verify password is masked', async () => {
      await expect(this.passwordInput).toHaveAttribute('type', 'password');
    });
  }

  async assertRepeatPasswordIsMasked() {
    await test.step('Verify repeat password is masked', async () => {
      await expect(this.repeatPasswordInput).toHaveAttribute(
        'type',
        'password',
      );
    });
  }
}
