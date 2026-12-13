import { BaseComponent } from '../BaseComponent';
import { expect } from '@playwright/test';

export class BaseHeader extends BaseComponent {
  #logo;

  constructor(page, userId) {
    super(page, userId);

    this.root = page.getByRole('banner');
    this.#logo = this.root.locator('[class*=Logo_logo]');
  }

  async assertLogoVisible() {
    await this.step('Assert logo visible', async () => {
      await expect(this.#logo).toBeVisible();
    });
  }
}
