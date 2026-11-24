import { BaseComponent } from '../../BaseComponent';
import { expect } from '@playwright/test';

const STEPS = [
  /01\.\s*Create an anonymous profile/,
  /02\.\s*Receive connections & chat with startups/,
  /03\.\s*Hunt offers & earn pricey NFT as you're hired/,
];

export class HowItWorksSection extends BaseComponent {
  #title;

  constructor(page, userId = 0) {
    super(page, userId);

    this.#title = page.getByRole('heading', { name: 'How it works' });
  }

  async assertVisible() {
    await this.step('Assert How it works is visible', async () => {
      await expect(this.#title).toBeVisible();

      for (const step of STEPS) {
        await expect(this.page.getByText(step)).toBeVisible();
      }
    });
  }
}
