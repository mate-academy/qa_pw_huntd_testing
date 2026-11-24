import { BaseComponent } from '../../BaseComponent';
import { expect } from '@playwright/test';

export class HotJobsSection extends BaseComponent {
  #title;
  #subtitle;
  #applyButtons;

  constructor(page, userId = 0) {
    super(page, userId);

    this.#title = page.getByRole('heading', { name: 'Your unicorn is waiting' });
    this.#subtitle = page.getByRole('heading', {
      name: 'Join the next Discord, OpenSea, Coinbase or Ethereum.',
    });
    this.#applyButtons = page.getByRole('button', { name: 'Apply' });
  }

  async assertVisible() {
    await this.step('Assert hot jobs are visible', async () => {
      await expect(this.#title).toBeVisible();
      await expect(this.#subtitle).toBeVisible();
      await expect(this.#applyButtons.first()).toBeVisible();
    });
  }
}
