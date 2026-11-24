import { BaseHeader } from './BaseHeader';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export const HEADER_ROLE = {
  candidate: 'candidate',
  recruiter: 'recruiter',
};

const EDIT_PROFILE_URL = {
  [HEADER_ROLE.candidate]: PAGES.candidateEditProfile,
  [HEADER_ROLE.recruiter]: PAGES.recruiterEditProfile,
};

export class AuthorizedHeader extends BaseHeader {
  #role;
  #profileButton;
  #avatar;
  #signOutButton;

  constructor(page, userId = 0, role = HEADER_ROLE.candidate) {
    super(page, userId);

    if (!EDIT_PROFILE_URL[role]) {
      throw new Error(`Unknown header role: ${role}`);
    }

    this.#role = role;
    this.#profileButton = this.root.getByRole('button', { name: 'Profile', exact: true });
    this.#avatar = this.root.locator('[class*=ProfileLinkModule_profileLink] > [class*=Avatar]');
    this.#signOutButton = this.root.getByRole('button', { name: 'Sign out' });
  }

  async #openMenu() {
    if (!(await this.#signOutButton.isVisible())) {
      await this.#profileButton.click();
    }

    await expect(this.#signOutButton).toBeVisible();
  }

  async #followMenuLink(name, url) {
    await this.step(`Click ${name}`, async () => {
      await this.#openMenu();
      await this.root.getByRole('link', { name, exact: true }).click();
      await expect(this.page).toHaveURL(url);
    });
  }

  async assertUserVisible() {
    await this.step('Assert profile and avatar are visible', async () => {
      await expect(this.#profileButton).toBeVisible();
      await expect(this.#avatar).toBeVisible();
      await expect(this.root.getByRole('link', { name: /^sign in$/i })).toBeHidden();
      await expect(this.root.getByRole('link', { name: /sign up/i })).toBeHidden();
    });
  }

  async clickEditProfile() {
    await this.#followMenuLink('Edit profile', EDIT_PROFILE_URL[this.#role]);
  }

  async clickAccountSettings() {
    await this.#followMenuLink('Account settings', PAGES.accountSettings);
  }

  async clickPreviewProfile() {
    await this.#followMenuLink('Preview profile', PAGES.recruiterPreview);
  }

  async clickHiringManagement() {
    await this.#followMenuLink('Hiring management', PAGES.hiringManagement);
  }

  async signOut() {
    await this.step('Sign out', async () => {
      await this.#openMenu();
      await this.#signOutButton.click();
      await expect(this.root.getByRole('link', { name: /^sign in$/i })).toBeVisible();
    });
  }
}
