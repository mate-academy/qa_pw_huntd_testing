import { BaseComponent } from '../BaseComponent';
import { expect } from '@playwright/test';

// The common publication bar on the candidate and recruiter preview.
export class PublicationStatus extends BaseComponent {
  #notPublished;

  constructor(page, userId) {
    super(page, userId);

    this.#notPublished = page.getByText('Not published', { exact: true });
  }

  async assertUnpublished() {
    await this.step('Assert profile is not published', async () => {
      await expect(this.#notPublished).toBeVisible();
    });
  }

  async assertActive() {
    await this.step('Assert profile is active', async () => {
      await expect(this.page.getByText('Active', { exact: true })).toBeVisible();
      await expect(this.#notPublished).toBeHidden();
    });
  }
}
