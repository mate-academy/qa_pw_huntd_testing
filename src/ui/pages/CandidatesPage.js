import { test, expect } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { CandidatesFilters } from '../components/CandidatesFilters.js';

export class CandidatesPage extends BasePage {
  constructor(page) {
    super(page);

    this.filters = new CandidatesFilters(page);

    this.candidatesCount = page
      .locator('p:visible')
      .filter({
        hasText: /^\d[\d,.\s]* anonymous candidates$/i,
      })
      .first();
  }

  async open() {
    await super.open('/candidates');
  }

  async assertPageIsOpened() {
    await test.step('Verify Candidates page is opened', async () => {
      await expect(this.page).toHaveURL(/\/candidates\/?$/);
      await expect(this.candidatesCount).toBeVisible();
    });
  }

  async assertCandidatesCountVisible() {
    await test.step('Verify candidates count is visible', async () => {
      await expect(this.candidatesCount).toBeVisible();
    });
  }
}
