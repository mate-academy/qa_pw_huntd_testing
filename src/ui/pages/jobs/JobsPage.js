import { expect } from "@playwright/test";
import { BasePage } from "../BasePage";
import { JobCardComponent } from "../../components/jobs/JobCardComponent";
import { JOB_CATEGORIES } from "../../constants/jobCategories";
import { SignUpPromptModal } from "../../components/modal/SignUpPromptModal";
import { SubscribeJobsComponent } from "../../components/jobs/SubscribeJobsComponent";

export class JobsPage extends BasePage {
  _url = "/jobs";
  _title = "Jobs";

  constructor(page, userId = 0) {
    super(page, userId);
    this.signUpPrompt = new SignUpPromptModal(page, userId);
    this.subscribe = new SubscribeJobsComponent(page, userId);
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

  tableHeader(name) {
    return this.page.getByText(name, { exact: true }).first();
  }

  get jobCards() {
    return this.page.locator("li").filter({
      has: this.page.locator("button", { hasText: /1-click apply/i }),
    });
  }

  get firstJobCard() {
    return new JobCardComponent(this.page, this.jobCards.first(), this.userId);
  }

  get viewMoreButton() {
    return this.page.getByRole("button", { name: "View more" });
  }

  get subscribeTitle() {
    return this.page.getByText("Stay on top of web3 jobs");
  }

  async assertElementsVisible() {
    await this.step("Assert Jobs page elements are visible", async () => {
      await this.assertElementVisible(
        this.postJobButton,
        '"Post a job" button',
      );
      await this.assertElementVisible(
        this.topCompaniesLink,
        '"Top companies" link',
      );

      for (const category of JOB_CATEGORIES) {
        await this.assertElementVisible(
          this.categoryLink(category),
          `"${category}" category link`,
        );
      }

      for (const header of ["Company | Position", "Details", "Status"]) {
        await this.assertElementVisible(
          this.tableHeader(header),
          `"${header}" table header`,
        );
      }

      await this.assertElementVisible(this.jobCards.first(), "first job card");
      await this.assertElementVisible(
        this.viewMoreButton,
        '"View more" button',
      );
      await this.assertElementVisible(
        this.subscribeTitle,
        "subscribe block title",
      );
    });
  }

  async assertAllJobCardsInfo() {
    await this.step("Assert every job card has required info", async () => {
      await expect(this.jobCards.first()).toBeVisible();
      const count = await this.jobCards.count();
      for (let i = 0; i < count; i++) {
        const card = new JobCardComponent(
          this.page,
          this.jobCards.nth(i),
          this.userId,
        );
        await card.assertInfoDisplayed();
      }
    });
  }

  get addJobManuallyOption() {
    return this.page.locator("button", { hasText: "Add job manualy" });
  }

  get importJobsOption() {
    return this.page.locator("button", { hasText: "Import jobs from ATS" });
  }

  async clickPostJob() {
    await this.step('Click "Post a job" button', async () => {
      await this.postJobButton.click();
    });
  }

  async assertPostJobOptionsVisible() {
    await this.step('Assert "Post a job" options are visible', async () => {
      await expect(this.addJobManuallyOption).toBeVisible();
      await expect(this.importJobsOption).toBeVisible();
    });
  }

  async clickTopCompanies() {
    await this.step('Click "Top companies" button', async () => {
      await this.topCompaniesLink.click();
    });
  }

  async clickCategory(name) {
    await this.step(`Click "${name}" category`, async () => {
      await this.categoryLink(name).click();
    });
  }

  async clickFirstJobApply() {
    await this.step('Click "1-Click apply" on the first job', async () => {
      const card = new JobCardComponent(
        this.page,
        this.jobCards.first(),
        this.userId,
      );
      await card.applyButton.click();
    });
  }

  async clickViewMore() {
    await this.step('Click "View more" button', async () => {
      await this.viewMoreButton.click();
    });
  }

  async clickAddJobManually() {
    await this.step('Click "Add job manualy" option', async () => {
      await expect(async () => {
        await this.postJobButton.hover();
        await this.addJobManuallyOption.click({ timeout: 5000 });
      }).toPass({ timeout: 30000 });
    });
  }

  async clickImportJobs() {
    await this.step('Click "Import jobs from ATS" option', async () => {
      await expect(async () => {
        await this.postJobButton.hover();
        await this.importJobsOption.click({ timeout: 5000 });
      }).toPass({ timeout: 30000 });
    });
  }

  async assertSignedInElementsVisible() {
    await this.step(
      "Assert Jobs page elements are visible for signed in user",
      async () => {
        await expect(this.topCompaniesLink).toBeVisible();

        for (const category of JOB_CATEGORIES) {
          await expect(this.categoryLink(category)).toBeVisible();
        }

        await expect(this.jobCards.first()).toBeVisible();
        await expect(this.postJobButton).toBeHidden();
      },
    );
  }

  async assertJobExpanded(title) {
    await this.step(`Assert "${title}" job card is expanded`, async () => {
      const card = this.jobCards.filter({ hasText: title }).first();
      await expect(
        card.getByText("Job description", { exact: true }),
      ).toBeVisible();
      await expect(card.locator("article li").first()).toBeVisible();
    });
  }
}
