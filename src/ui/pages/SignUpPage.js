import { test, expect } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { SignUpForm } from '../components/SignUpForm.js';

export class SignUpPage extends BasePage {
  constructor(page) {
    super(page);

    this.signUpForm = new SignUpForm(page);

    this.heading = page.getByText('Welcome aboard!', {
      exact: true,
    });
  }

  async open() {
    await super.open('/sign-up');
  }

  async assertPageIsOpened() {
    await test.step('Verify Sign Up page is opened', async () => {
      await expect(this.page).toHaveURL(/\/sign-up\/?$/);
      await expect(this.heading).toBeVisible();
      await this.signUpForm.assertFormIsVisible();
    });
  }
}
