import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class SalariesPage extends BasePage {
  constructor(page, category = "Backend", userId = 0) {
    super(page, userId);
    const slug = category.toLowerCase().replace(/\s+/g, "-");
    this._url = `/salaries/web3-${slug}`;
    this._title = `Web3 ${category.replace("-", " ")} Developer jobs with salaries`;
  }

  get averageLabel() {
    return this.page.getByText(/^average annual salary$/i);
  }

  get questionHeading() {
    return this.page.getByRole("heading", {
      name: /^How much does a Web3 .+ Developer make\?$/,
    });
  }

  get salaryText() {
    return this.page.getByText(/average base annual salary for a Web3/i);
  }

  get latestJobsLabel() {
    return this.page.getByText("Latest jobs", { exact: true });
  }

  get jobDetailsLinks() {
    return this.page.getByText("Job details", { exact: true });
  }

  async assertPageDisplayed() {
    await this.step("Assert salary page elements are displayed", async () => {
      await this.assertElementVisible(
        this.averageLabel,
        "average salary label",
      );
      await this.assertElementVisible(this.questionHeading, "question heading");
      await this.assertElementVisible(this.salaryText, "salary text");
      await this.assertElementVisible(
        this.latestJobsLabel,
        "latest jobs label",
      );
      await this.assertElementVisible(
        this.jobDetailsLinks.first(),
        "first job details link",
      );
    });
  }

  async assertSalaryValues() {
    await this.step("Assert minimum <= average <= maximum", async () => {
      const text = await this.salaryText.innerText();
      const match = text.match(
        /\$(\d+)k per year\. Minimum is \$(\d+)k, maximum is \$(\d+)k/i,
      );
      expect(
        match,
        `Salary text has format $<number>k: "${text}"`,
      ).not.toBeNull();
      const [average, min, max] = match.slice(1).map(Number);
      expect(min).toBeLessThanOrEqual(average);
      expect(average).toBeLessThanOrEqual(max);
    });
  }
}
