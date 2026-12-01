import { test, expect } from '@playwright/test';
import { BaseComponent } from './BaseComponent.js';

export class JobCategories extends BaseComponent {
  constructor(page) {
    super(page);
  }

  async selectCategory(category) {
    await test.step(`Select ${category} job category`, async () => {
      await this.page
        .getByRole('link', {
          name: category,
          exact: true,
        })
        .click();
    });
  }

  async assertCategorySelected(category) {
    await test.step(`Verify ${category} category is opened`, async () => {
      const slug = category.toLowerCase();

      await expect(this.page).toHaveURL(new RegExp(`/jobs/web3-${slug}/?$`));

      await expect(
        this.page.getByRole('heading', {
          name: `Web3 ${category} Jobs`,
          exact: true,
        }),
      ).toBeVisible();
    });
  }
}
