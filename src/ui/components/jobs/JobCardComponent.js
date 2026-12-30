import { expect } from "@playwright/test";
import { BaseComponent } from "../BaseComponent";

export class JobCardComponent extends BaseComponent {
  constructor(page, root, userId = 0) {
    super(page, root, userId);
  }

  get logo() {
    return this.root.locator("img").first();
  }

  get companyName() {
    return this.root.locator("p").first();
  }

  get salary() {
    return this.root.getByText(/\$\s?\d/).first();
  }

  get detailsToggle() {
    return this.root.getByText("Job details", { exact: true });
  }

  get detailsArrow() {
    return this.root.locator('[class*="detailsButton"] svg');
  }

  get detailedInfo() {
    return this.root.locator('article[class*="detailedInfo"]');
  }

  get location() {
    return this.root.locator('[class*="VacancyCard_detailsItem"]').nth(0);
  }

  get employmentType() {
    return this.root.locator('[class*="VacancyCard_detailsItem"]').nth(1);
  }

  get applyButton() {
    return this.root.locator("button", { hasText: /1-click apply/i }).first();
  }

  async assertCompanyNameFilled() {
    await this.step("Assert company name is not empty", async () => {
      await expect(this.companyName).toHaveText(/\S/);
    });
  }

  async assertInfoDisplayed() {
    await this.step(
      "Assert job card contains required information",
      async () => {
        await this.assertElementVisible(this.logo, "company logo");
        await this.assertCompanyNameFilled();
        await this.assertElementVisible(this.salary, "salary");
        await this.assertElementVisible(this.detailsToggle, "details toggle");
        await this.assertElementVisible(this.applyButton, '"Apply" button');
      },
    );
  }

  async clickDetails() {
    await this.step('Click "Job details" on the job card', async () => {
      await this.detailsToggle.click();
    });
  }

  async assertDetailsExpanded() {
    await this.step("Assert the job details block is expanded", async () => {
      await expect(this.detailedInfo).toHaveClass(/is-active/);
      await expect(this.detailedInfo).toContainText("Job description");
      await expect(this.detailedInfo).toContainText(/\d.*years?|Less than/i);
      await expect(this.detailsArrow).toHaveClass(/icon-chevron-up/);
    });
  }

  async assertDetailsCollapsed() {
    await this.step("Assert the job details block is collapsed", async () => {
      await expect(this.detailedInfo).not.toHaveClass(/is-active/);
      await expect(this.detailsArrow).toHaveClass(/icon-chevron-down/);
    });
  }

  async assertDetailsMatchCard() {
    await this.step("Assert job details match the job card", async () => {
      const location = (await this.location.innerText()).trim();
      const employmentType = (await this.employmentType.innerText()).trim();
      await expect(this.detailedInfo).toContainText(location);
      await expect(this.detailedInfo).toContainText(employmentType);
    });
  }
}
