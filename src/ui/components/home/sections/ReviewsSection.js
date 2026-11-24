import { BaseComponent } from '../../BaseComponent';
import { expect } from '@playwright/test';

export class ReviewsSection extends BaseComponent {
  #title;

  constructor(page, userId = 0) {
    super(page, userId);

    this.#title = page.getByRole('heading', { name: 'Engineers say about Huntd' });
  }

  async assertVisible() {
    await this.step('Assert reviews are visible', async () => {
      await expect(this.#title).toBeVisible();
      await expect(this.page.getByText('Lucas').first()).toBeVisible();
    });
  }
}
