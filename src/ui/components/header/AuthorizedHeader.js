import { BaseHeader } from './BaseHeader';
import { expect } from '@playwright/test';

export class AuthorizedHeader extends BaseHeader {
  #profileButton;
  #avatar;
  #signOutButton;
  #draft;
  #inReview;
  #inactive;
  #signInLink;

  constructor(page, userId) {
    super(page, userId);

    this.#profileButton = this.root.getByRole('button', { name: 'Profile', exact: true });
    this.#avatar = this.root.locator('[class*=ProfileLinkModule_profileLink] > [class*=Avatar]');
    this.#signOutButton = this.root.getByRole('button', { name: 'Sign out' });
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

  async signOut() {
    await this.step('Sign out', async () => {
      await this.#openMenu();
      await this.#signOutButton.click();
      await expect(this.#signInLink).toBeVisible();
    });
  }
}
