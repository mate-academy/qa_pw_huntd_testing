import { expect } from "@playwright/test";
import { BasePage } from "../BasePage";

export class JobCategoryPage extends BasePage {
  constructor(page, category, userId = 0) {
    super(page, userId);
    const slug = category.toLowerCase().replace(/\s+/g, "-");
    this._url = `/jobs/web3-${slug}`;
    this._title = `Web3 ${category.replace("-", " ")} Jobs`;
  }

  get salariesLink() {
    return this.page.getByRole("link", { name: "Web3 Salaries", exact: true });
  }

  get topCompaniesLink() {
    return this.page.getByRole("link", { name: "Top companies", exact: true });
  }

  async assertButtonsVisible() {
    await this.step(
      'Assert "Web3 Salaries" and "Top companies" buttons are visible',
      async () => {
        await expect(this.salariesLink).toBeVisible();
        await expect(this.topCompaniesLink).toBeVisible();
      },
    );
  }
}
