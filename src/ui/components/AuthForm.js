import { test, expect } from '@playwright/test';
import { BaseComponent } from './BaseComponent.js';

export class AuthForm extends BaseComponent {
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

    this.signInButton = page.getByRole('button', {
      name: 'Sign In',
      exact: true,
    });

    this.wrongCredentialsError = page.getByText('Wrong credentials', {
      exact: true,
    });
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

  async clickSignIn() {
    await test.step('Submit sign-in form', async () => {
      await this.signInButton.click();
    });
  }

  async signIn(email, password) {
    await this.fillEmail(email);
    await this.fillPassword(password);
    await this.clickSignIn();
  }

  async assertFormIsVisible() {
    await test.step('Verify sign-in form is visible', async () => {
      await expect(this.emailInput).toBeVisible();
      await expect(this.passwordInput).toBeVisible();
      await expect(this.signInButton).toBeVisible();
    });
  }

  async assertWrongCredentialsError() {
    await test.step('Verify wrong credentials error', async () => {
      await expect(this.wrongCredentialsError).toBeVisible();
    });
  }

  async assertPasswordIsMasked() {
    await test.step('Verify password is masked', async () => {
      await expect(this.passwordInput).toHaveAttribute('type', 'password');
    });
  }
}
