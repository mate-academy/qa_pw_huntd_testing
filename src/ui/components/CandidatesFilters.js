import { test, expect } from '@playwright/test';
import { BaseComponent } from './BaseComponent.js';

export class CandidatesFilters extends BaseComponent {
  constructor(page) {
    super(page);

    this.registrationHeading = page.getByRole('heading', {
      name: /Oops! Seems you haven.t signed up/i,
    });

    this.signInLink = page
      .getByRole('link', {
        name: 'Sign In',
        exact: true,
      })
      .last();

    this.signUpLink = page
      .getByText(/^Free Sign Up$/i)
      .filter({ visible: true })
      .last();
  }

  async assertRegistrationRequired() {
    await test.step('Verify guest registration is required', async () => {
      await expect(this.registrationHeading).toBeVisible();
      await expect(this.signInLink).toBeVisible();
      await expect(this.signUpLink).toBeVisible();
    });
  }

  async clickSignIn() {
    await test.step('Click Sign In from Candidates', async () => {
      await this.signInLink.click();
    });
  }

  async clickSignUp() {
    await test.step('Click Sign Up from Candidates', async () => {
      await this.signUpLink.click();
    });
  }
}
