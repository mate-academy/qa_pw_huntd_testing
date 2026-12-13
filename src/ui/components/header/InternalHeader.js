import { AuthorizedHeader } from './AuthorizedHeader';
import { expect } from '@playwright/test';

export class InternalHeader extends AuthorizedHeader {
  #navigation;

  constructor(page, userId) {
    super(page, userId);

    this.#navigation = this.root.locator('[class*=HeaderNav_nav]');
  }

  async assertVisible() {
    await this.step('Assert logged-in header with navigation is visible', async () => {
      await this.assertLogoVisible();
      await this.assertUserVisible();
      await expect(this.#navigation.getByRole('link', { name: 'Candidates', exact: true })).toBeVisible();
      await expect(this.#navigation.getByRole('link', { name: 'Jobs', exact: true })).toBeVisible();
      await expect(this.#navigation.getByRole('link', { name: 'Chats', exact: true })).toBeVisible();
    });
  }
}
