import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { JOB_CATEGORIES } from "../constants/jobCategories";

export class CompanyPage extends BasePage {
  constructor(page, slug, userId = 0) {
    super(page, userId);
    this._url = `/jobs/company/${slug}`;
    this._title = `Web3 jobs at ${slug}`;
  }

  get postJobButton() {
    return this.page.getByRole("button", { name: "Post a job" });
  }

  get topCompaniesLink() {
    return this.page.getByRole("link", { name: "Top companies", exact: true });
  }

  categoryLink(name) {
    return this.page.getByRole("link", { name, exact: true });
  }

  get jobCards() {
    return this.page.locator("li").filter({
      has: this.page.locator("button", { hasText: /1-click apply/i }),
    });
  }

  get cardCompanyNames() {
    return this.jobCards.locator('[class*="VacancyCard_companyName"]');
  }

  get noJobsTitle() {
    return this.page.getByRole("heading", {
      name: "Oops! No such jobs yet",
      level: 1,
    });
  }

  async assertElementsVisible() {
    await this.step("Assert Company page elements are visible", async () => {
      await this.assertTitleVisible();
      await expect(this.postJobButton).toBeVisible();
      await expect(this.topCompaniesLink).toBeVisible();

      for (const category of JOB_CATEGORIES) {
        await expect(this.categoryLink(category)).toBeVisible();
      }

      await expect(this.jobCards.first()).toBeVisible();
    });
  }

  async assertAllJobsBelongTo(companyName) {
    await this.step(
      `Assert every job card has company "${companyName}"`,
      async () => {
        await expect(this.jobCards.first()).toBeVisible();
        const names = await this.cardCompanyNames.allInnerTexts();
        expect(names.length).toBeGreaterThan(0);
        expect(new Set(names)).toEqual(new Set([companyName]));
      },
    );
  }

  async assertNoJobs() {
    await this.step(
      'Assert "No such jobs yet" message and no job cards',
      async () => {
        await expect(this.noJobsTitle).toBeVisible();
        await expect(this.jobCards).toHaveCount(0);
      },
    );
  }
}
