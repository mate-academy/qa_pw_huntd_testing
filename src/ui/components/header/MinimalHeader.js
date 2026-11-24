import { AuthorizedHeader } from './AuthorizedHeader';
import { expect } from '@playwright/test';

export class MinimalHeader extends AuthorizedHeader {
  #navigation;

  constructor(page, userId = 0, role) {
    super(page, userId, role);

    this.#navigation = this.root.locator('[class*=HeaderNav_nav]');
  }

  async assertVisible() {
    await this.step('Assert logged-in header without navigation is visible', async () => {
      await this.assertLogoVisible();
      await this.assertUserVisible();
      await expect(this.#navigation.getByRole('link')).toHaveCount(0);
    });
  }
}
