import { BaseComponent } from '../BaseComponent';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class BaseHeader extends BaseComponent {
  #logo;
  #logoLink;

  constructor(page, userId) {
    super(page, userId);

    this.root = page.getByRole('banner');
    this.#logo = this.root.locator('[class*=Logo_logo]');
    this.#logoLink = this.root.getByRole('link', { name: 'Huntd' });
  }

  async followLink(link, name, url) {
    await this.step(`Click ${name}`, async () => {
      await link.click();
      await expect(this.page).toHaveURL(url);
    });
  }

  async clickLogo() {
    await this.step('Click logo', async () => {
      await this.#logoLink.click();
      await expect(this.page).toHaveURL(PAGES.home);
    });
  }

  async assertLogoVisible() {
    await this.step('Assert logo visible', async () => {
      await expect(this.#logo).toBeVisible();
    });
  }
}
