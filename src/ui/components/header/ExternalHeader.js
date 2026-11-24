import { BaseHeader } from './BaseHeader';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class ExternalHeader extends BaseHeader {
  #signInLink;
  #signUpLink;
  #candidatesLink;
  #jobsLink;

  constructor(page, userId = 0) {
    super(page, userId);

    this.#signInLink = this.root.getByRole('link', { name: /^sign in$/i });
    this.#signUpLink = this.root.getByRole('link', { name: /sign up/i });
    this.#candidatesLink = this.root.getByRole('link', { name: 'Candidates', exact: true });
    this.#jobsLink = this.root.getByRole('link', { name: 'Jobs', exact: true });
  }

  async #follow(link, name, url) {
    await this.step(`Click ${name}`, async () => {
      await link.click();
      await expect(this.page).toHaveURL(url);
    });
  }

  async clickSignInButton() {
    await this.#follow(this.#signInLink, 'Sign in', PAGES.signIn);
  }

  async clickSignUpButton() {
    await this.#follow(this.#signUpLink, 'Sign up', PAGES.signUp);
  }

  async clickCandidatesLink() {
    await this.#follow(this.#candidatesLink, 'Candidates', PAGES.candidates);
  }

  async clickJobsLink() {
    await this.#follow(this.#jobsLink, 'Jobs', PAGES.jobs);
  }

  async assertVisible() {
    await this.step('Assert guest header is visible', async () => {
      await this.assertLogoVisible();
      await expect(this.#signInLink).toBeVisible();
      await expect(this.#signUpLink).toBeVisible();
      await expect(this.#candidatesLink).toBeVisible();
      await expect(this.#jobsLink).toBeVisible();
      await expect(this.root.getByRole('link', { name: 'Chats' })).toBeHidden();
      await expect(this.root.getByRole('button', { name: 'Profile', exact: true })).toBeHidden();
    });
  }
}
