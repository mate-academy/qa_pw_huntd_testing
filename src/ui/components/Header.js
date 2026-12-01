import { test } from '@playwright/test';
import { BaseComponent } from './BaseComponent.js';

export class Header extends BaseComponent {
  constructor(page) {
    super(page);

    this.banner = page.getByRole('banner');

    this.signInLink = this.banner.getByRole('link', {
      name: 'Sign In',
      exact: true,
    });

    this.signUpLink = this.banner.getByRole('link', {
      name: /^(Free )?Sign up$/i,
    });

    this.candidatesLink = this.banner.getByRole('link', {
      name: 'Candidates',
      exact: true,
    });

    this.jobsLink = this.banner.getByRole('link', {
      name: 'Jobs',
      exact: true,
    });
  }

  async clickSignIn() {
    await test.step('Click Sign In link', async () => {
      await this.signInLink.click();
    });
  }

  async clickSignUp() {
    await test.step('Click Sign Up link', async () => {
      await this.signUpLink.click();
    });
  }

  async clickCandidates() {
    await test.step('Click Candidates link', async () => {
      await this.candidatesLink.click();
    });
  }

  async clickJobs() {
    await test.step('Click Jobs link', async () => {
      await this.jobsLink.click();
    });
  }
}
