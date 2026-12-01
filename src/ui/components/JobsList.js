import { test, expect } from '@playwright/test';
import { BaseComponent } from './BaseComponent.js';
import { JobCard } from './JobCard.js';

export class JobsList extends BaseComponent {
  constructor(page) {
    super(page);

    this.cards = page.locator('div[class*="VacancyCard_vacancyCardWrapper"]');
  }

  getCard(index = 0) {
    return new JobCard(this.page, this.cards.nth(index));
  }

  getFirstCard() {
    return this.getCard(0);
  }

  async getCardsCount() {
    return this.cards.count();
  }

  async assertJobsAreVisible() {
    await test.step('Verify job cards are visible', async () => {
      await expect(this.cards.first()).toBeVisible();
    });
  }

  async assertJobsMatchCategory(category) {
    await test.step(`Verify displayed jobs match ${category} category`, async () => {
      await this.assertJobsAreVisible();

      const cardsCount = await this.getCardsCount();

      expect(cardsCount).toBeGreaterThan(0);

      for (let index = 0; index < cardsCount; index++) {
        const jobCard = this.getCard(index);

        await jobCard.assertMatchesCategory(category);
      }
    });
  }
}
