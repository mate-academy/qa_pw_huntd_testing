import { expect } from "@playwright/test";
import { BasePage } from "../BasePage";
import { FeedbackModal } from "../../components/modal/FeedbackModal";

export class ChooseProfilePage extends BasePage {
  _url = "/choose-profile";
  _title = "I am...";

  constructor(page, userId = 0) {
    super(page, userId);
    this.feedback = new FeedbackModal(page, userId);
  }

  get candidateOption() {
    return this.page.getByRole("link", { name: /Candidate/ });
  }

  get recruiterOption() {
    return this.page.getByRole("link", { name: /Recruiter/ });
  }

  async assertProfileOptionsVisible() {
    await this.step("Assert profile options are displayed", async () => {
      await expect(this.candidateOption).toBeVisible();
      await expect(this.candidateOption).toContainText(
        "hunting for interesting job offers",
      );
      await expect(this.recruiterOption).toBeVisible();
      await expect(this.recruiterOption).toContainText("hiring talent");
    });
  }

  async chooseRecruiter() {
    await this.step('Choose "Recruiter" profile', async () => {
      await this.recruiterOption.click();
    });
  }

  async chooseCandidate() {
    await this.step('Choose "Candidate" profile', async () => {
      await this.candidateOption.click();
    });
  }

  get bonusLink() {
    return this.page.getByRole("link", { name: "Spread the word and get NFT" });
  }

  get helpButton() {
    return this.page.getByRole("button", { name: "?", exact: true });
  }

  async clickBonus() {
    await this.step('Click "Bonus" button', async () => {
      await this.bonusLink.click();
    });
  }

  async assertXPageOpened(target) {
    await this.step("Assert X (Twitter) page is opened", async () => {
      await expect(target).toHaveURL(/(x|twitter)\.com/);
    });
  }

  async clickHelp() {
    await this.step('Click "?" button', async () => {
      await this.helpButton.click();
    });
  }

  async assertPageDisplayed() {
    await this.step("Assert Choose profile page is displayed", async () => {
      await this.assertTitleVisible();
      await this.assertProfileOptionsVisible();
      await expect(this.bonusLink).toBeVisible();
      await expect(this.page.getByText("Bonus", { exact: true })).toBeVisible();
      await expect(this.helpButton).toBeVisible();
      for (const name of ["Candidates", "Jobs", "Sign In", "Sign up"]) {
        await expect(
          this.header.root.getByRole("link", { name, exact: true }),
        ).toBeHidden();
      }
    });
  }
}
