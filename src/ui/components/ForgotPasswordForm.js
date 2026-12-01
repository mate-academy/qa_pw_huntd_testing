import { test, expect } from '@playwright/test';
import { BaseComponent } from './BaseComponent.js';

export class ForgotPasswordForm extends BaseComponent {
  constructor(page) {
    super(page);

    this.emailInput = page.getByRole('textbox', {
      name: 'Email',
      exact: true,
    });

    this.sendCodeButton = page.getByRole('button', {
      name: 'Send code',
      exact: true,
    });

    this.emailRequiredError = page.getByText('Email is required', {
      exact: true,
    });

    this.signInLink = page
      .getByRole('link', {
        name: 'Sign In',
        exact: true,
      })
      .last();
  }

  async fillEmail(email) {
    await test.step('Fill recovery email field', async () => {
      await this.emailInput.fill(email);
    });
  }

  async clickSendCode() {
    await test.step('Click Send Code button', async () => {
      await this.sendCodeButton.click();
    });
  }

  async sendCode(email) {
    await this.fillEmail(email);
    await this.clickSendCode();
  }

  async clickSignIn() {
    await test.step('Return to Sign In page', async () => {
      await this.signInLink.click();
    });
  }

  async assertFormIsVisible() {
    await test.step('Verify Forgot Password form is visible', async () => {
      await expect(this.emailInput).toBeVisible();
      await expect(this.sendCodeButton).toBeVisible();
    });
  }

  async assertEmailRequiredError() {
    await test.step('Verify email required error', async () => {
      await expect(this.emailRequiredError).toBeVisible();
    });
  }

  async assertInvalidEmail() {
    await test.step('Verify invalid recovery email', async () => {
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
}
