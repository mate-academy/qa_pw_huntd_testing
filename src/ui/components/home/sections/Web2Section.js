import { BaseComponent } from '../../BaseComponent';
import { PAGES } from '../../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class Web2Section extends BaseComponent {
  #title;
  #discoverLink;

  constructor(page, userId = 0) {
    super(page, userId);

    this.#title = page.getByRole('heading', {
      name: 'You\'re a web2 dev? Join web3 with your current skills!',
    });
    this.#discoverLink = page.getByRole('link', { name: 'Discover' });
  }

  async clickDiscover() {
    await this.step('Click Discover', async () => {
      await this.#discoverLink.click();
      await expect(this.page).toHaveURL(PAGES.jobs);
    });
  }

  async assertVisible() {
    await this.step('Assert web2 section is visible', async () => {
      await expect(this.#title).toBeVisible();
      await expect(this.page.getByText('Pick from the right jobs')).toBeVisible();
      await expect(this.page.getByText('Get a salary hike')).toBeVisible();
      await expect(this.page.getByText('Build the future')).toBeVisible();
      await expect(this.#discoverLink).toBeVisible();
    });
  }
}
