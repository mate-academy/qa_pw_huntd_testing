import { test, expect } from '@playwright/test';
import { BaseComponent } from './BaseComponent.js';

export class JobCard extends BaseComponent {
  constructor(page, card) {
    super(page);

    this.card = card;

    this.detailsButton = this.card.locator(
      'div[class*="VacancyCard_detailsButton"]',
    );

    this.applyButton = this.card
      .getByText(/^1-click apply$/i)
      .filter({ visible: true })
      .first();

    this.detailsContent = this.card.locator(
      'article[class*="VacancyCard_detailedInfo"]',
    );

    this.description = this.detailsContent.getByText('Job description', {
      exact: true,
    });
  }

  async openDetails() {
    await test.step('Open job details', async () => {
      await expect(this.detailsButton).toBeVisible();
      await this.detailsButton.click();
    });
  }

  async closeDetails() {
    await test.step('Close job details', async () => {
      await this.detailsButton.click();
    });
  }

  async assertDetailsOpened() {
    await test.step('Verify job details are visible', async () => {
      await expect(this.description).toBeVisible();
    });
  }

  async assertDetailsClosed() {
    await test.step('Verify job details are hidden', async () => {
      await expect(this.description).toBeHidden();
    });
  }

  async clickApply() {
    await test.step('Click 1-Click Apply', async () => {
      await expect(this.applyButton).toBeVisible();
      await this.applyButton.click();
    });
  }

  async assertMatchesCategory(category) {
    await test.step(`Verify job matches ${category} category`, async () => {
      const categoryPatterns = {
        Backend: /\bback[\s-]?end\b/i,
        Frontend: /\bfront[\s-]?end\b/i,
        React: /\breact(?:\.?js)?\b/i,
      };

      const pattern = categoryPatterns[category];

      if (!pattern) {
        throw new Error(`Unsupported category: ${category}`);
      }

      await expect(this.card).toBeVisible();

      await this.openDetails();
      await this.assertDetailsOpened();

      const jobText = await this.card.innerText();

      expect(jobText, `Job should match the ${category} category`).toMatch(
        pattern,
      );

      await this.closeDetails();
      await this.assertDetailsClosed();
    });
  }
}
