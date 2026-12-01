import { test, expect } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { AuthForm } from '../components/AuthForm.js';

export class SignInPage extends BasePage {
  constructor(page) {
    super(page);

    this.authForm = new AuthForm(page);

    this.heading = page.getByText('Welcome Back!', {
      exact: true,
    });

    this.forgotPasswordLink = page.getByRole('link', {
      name: 'Forgot password',
      exact: true,
    });
  }

  async open() {
    await super.open('/sign-in');
  }

  async clickForgotPassword() {
    await test.step('Click Forgot Password link', async () => {
      await this.forgotPasswordLink.click();
    });
  }

  async assertPageIsOpened() {
    await test.step('Verify Sign In page is opened', async () => {
      await expect(this.page).toHaveURL(/\/sign-in\/?$/);
      await expect(this.heading).toBeVisible();
      await this.authForm.assertFormIsVisible();
    });
  }
}
