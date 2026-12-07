import { BaseHeader } from './BaseHeader';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

function pathname(url) {
  return new URL(url).pathname;
}

export const HEADER_ROLE = {
  candidate: 'candidate',
  recruiter: 'recruiter',
};

const EDIT_PROFILE_URL = {
  [HEADER_ROLE.candidate]: PAGES.candidateEditProfile,
  [HEADER_ROLE.recruiter]: PAGES.recruiterEditProfile,
};

const PREVIEW_URL = {
  [HEADER_ROLE.candidate]: PAGES.candidatePreview,
  [HEADER_ROLE.recruiter]: PAGES.recruiterPreview,
};

export class AuthorizedHeader extends BaseHeader {
  #role;
  #profileButton;
  #avatar;
  #signOutButton;
  #candidateRole;
  #recruiterRole;
  #previewLink;
  #editLink;
  #hiringLink;
  #settingsLink;
  #draft;
  #inReview;
  #inactive;
  #signInLink;

  constructor(page, userId, role = HEADER_ROLE.candidate) {
    super(page, userId);

    if (!EDIT_PROFILE_URL[role]) {
      throw new Error(`Unknown header role: ${role}`);
    }

    this.#role = role;
    this.#profileButton = this.root.getByRole('button', { name: 'Profile', exact: true });
    this.#avatar = this.root.locator('[class*=ProfileLinkModule_profileLink] > [class*=Avatar]');
    this.#signOutButton = this.root.getByRole('button', { name: 'Sign out' });
    this.#candidateRole = this.root.getByRole('button', { name: 'Candidate', exact: true });
    this.#recruiterRole = this.root.getByRole('button', { name: 'Recruiter', exact: true });
    this.#previewLink = this.root.getByRole('link', { name: 'Preview profile', exact: true });
    this.#editLink = this.root.getByRole('link', { name: 'Edit profile', exact: true });
    this.#hiringLink = this.root.getByRole('link', { name: 'Hiring management', exact: true });
    this.#settingsLink = this.root.getByRole('link', { name: 'Account settings', exact: true });
    this.#draft = this.root.getByText('Draft', { exact: true });
    this.#inReview = this.root.getByText('In review', { exact: true });
    this.#inactive = this.root.getByText('Inactive', { exact: true });
    this.#signInLink = this.root.getByRole('link', { name: /^sign in$/i });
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

  async assertDraft() {
    await this.step('Assert profile status is draft', async () => {
      await expect(this.#draft).toBeVisible();
    });
  }

  async assertNoDraft() {
    await this.step('Assert profile status is not draft', async () => {
      await expect(this.#draft).toBeHidden();
    });
  }

  async assertInReview() {
    await this.step('Assert profile status is in review', async () => {
      await expect(this.#inReview).toBeVisible();
    });
  }

  async assertNoInReview() {
    await this.step('Assert profile status is not in review', async () => {
      await expect(this.#inReview).toBeHidden();
    });
  }

  async assertInactive() {
    await this.step('Assert profile status is inactive', async () => {
      await expect(this.#inactive).toBeVisible();
    });
  }

  async assertNoInactive() {
    await this.step('Assert profile status is not inactive', async () => {
      await expect(this.#inactive).toBeHidden();
    });
  }

  async assertEmptyAvatar() {
    await this.step('Assert avatar is empty', async () => {
      await expect(this.#avatar).toHaveClass(/userAvatarEmpty/);
    });
  }

  async assertAvatarPhoto() {
    await this.step('Assert avatar shows a photo', async () => {
      await expect(this.#avatar).not.toHaveClass(/userAvatarEmpty/);
    });
  }

  async assertUserVisible() {
    await this.step('Assert profile and avatar are visible', async () => {
      await expect(this.#profileButton).toBeVisible();
      await expect(this.#avatar).toBeVisible();
      await expect(this.#signInLink).toBeHidden();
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
    await this.#followMenuLink('Preview profile', PREVIEW_URL[this.#role]);
  }

  async clickHiringManagement() {
    await this.#followMenuLink('Hiring management', PAGES.hiringManagement);
  }

  async assertCandidateMenu() {
    await this.step('Assert candidate menu', async () => {
      await this.#openMenu();
      await expect(this.#candidateRole).toBeVisible();
      await expect(this.#recruiterRole).toBeVisible();
      await this.#candidateRole.click();
      await expect(this.#previewLink).toHaveAttribute('href', pathname(PAGES.candidatePreview));
      await expect(this.#editLink).toHaveAttribute('href', pathname(PAGES.candidateEditProfile));
      await expect(this.#hiringLink).toHaveCount(0);
      await expect(this.#settingsLink).toBeVisible();
      await expect(this.#signOutButton).toBeVisible();
    });
  }

  async assertRecruiterMenu() {
    await this.step('Assert recruiter menu', async () => {
      await this.#openMenu();
      await expect(this.#candidateRole).toBeVisible();
      await expect(this.#recruiterRole).toBeVisible();
      await this.#recruiterRole.click();
      await expect(this.#previewLink).toHaveAttribute('href', pathname(PAGES.recruiterPreview));
      await expect(this.#editLink).toHaveAttribute('href', pathname(PAGES.recruiterEditProfile));
      await expect(this.#hiringLink).toBeVisible();
      await expect(this.#settingsLink).toBeVisible();
      await expect(this.#signOutButton).toBeVisible();
    });
  }

  async signOut() {
    await this.step('Sign out', async () => {
      await this.#openMenu();
      await this.#signOutButton.click();
      await expect(this.#signInLink).toBeVisible();
    });
  }
}
