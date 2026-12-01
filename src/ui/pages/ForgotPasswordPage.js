import { test, expect } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { ForgotPasswordForm } from '../components/ForgotPasswordForm.js';

export class ForgotPasswordPage extends BasePage {
  constructor(page) {
    super(page);

    this.forgotPasswordForm = new ForgotPasswordForm(page);

    this.heading = page.getByText('Forgot password', {
      exact: true,
    });
  }

  async open() {
    await super.open('/forgot-password');
  }

  async assertPageIsOpened() {
    await test.step('Verify Forgot Password page is opened', async () => {
      await expect(this.page).toHaveURL(/\/forgot-password\/?$/);

      await expect(this.heading).toBeVisible();
      await this.forgotPasswordForm.assertFormIsVisible();
    });
  }
}
