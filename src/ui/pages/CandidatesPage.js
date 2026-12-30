import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { CandidateFiltersComponent } from "../components/candidates/CandidateFiltersComponent";
import {
  FILTER_LABELS,
  SIGN_UP_PROMPT_MESSAGES,
} from "../constants/candidates";

export class CandidatesPage extends BasePage {
  _url = "/candidates";
  _title = "Candidates";

  constructor(page, userId = 0) {
    super(page, userId);
    this.filters = new CandidateFiltersComponent(page, userId);
  }

  get filtersPanel() {
    return this.page.locator('[class*="CandidateProfilesList_filtersWra"]');
  }

  get filtersForm() {
    return this.page
      .locator('form[class*="Filters_form"]')
      .filter({ visible: true });
  }

  get signUpPrompt() {
    return this.page
      .locator('[class*="NotAuthorizedFilters_disabledFilters__"]')
      .filter({ visible: true });
  }

  get promptSignUpLink() {
    return this.signUpPrompt.getByRole("link", { name: "Free sign up" });
  }

  get promptSignInLink() {
    return this.signUpPrompt.getByRole("link", { name: "Sign In" });
  }

  get counter() {
    return this.page
      .getByText(/^\d+ anonymous candidates$/)
      .filter({ visible: true })
      .first();
  }

  get viewMoreLink() {
    return this.page.getByRole("link", {
      name: /^View \d+ more candidates$/i,
    });
  }

  get headerSignUpLink() {
    return this.header.root.getByRole("link", { name: "Free sign up" });
  }

  async assertFiltersVisible() {
    await this.step("Assert filters panel is visible", async () => {
      for (const label of FILTER_LABELS) {
        await expect(
          this.filtersForm.getByText(label, { exact: true }).first(),
        ).toBeVisible();
      }
      await expect(
        this.filtersForm.getByRole("button", { name: "Annual" }),
      ).toBeVisible();
      await expect(
        this.filtersForm.getByRole("button", { name: "Monthly" }),
      ).toBeVisible();
      await expect(
        this.filtersForm.getByRole("button", { name: "Timezone" }),
      ).toBeVisible();
      await expect(
        this.filtersForm.getByRole("button", { name: "Country/city" }),
      ).toBeVisible();
      await expect(this.filtersForm.getByText("Show map")).toBeVisible();
    });
  }

  async assertCounterVisible() {
    await this.step(
      'Assert "anonymous candidates" counter is visible',
      async () => {
        await expect(this.counter).toBeVisible();
      },
    );
  }

  async assertNoCandidateCards() {
    await this.step("Assert candidate cards are not displayed", async () => {
      await expect(
        this.page.locator('[class*="CandidateProfileCard"]'),
      ).toHaveCount(0);
    });
  }

  async hoverFilters() {
    await this.step("Hover over the filters panel", async () => {
      await this.filtersPanel.hover();
    });
  }

  async assertSignUpPromptHidden() {
    await this.step("Assert sign up prompt is not shown", async () => {
      await expect(this.signUpPrompt).toHaveCSS("opacity", "0");
    });
  }

  async assertSignUpPromptShown() {
    await this.step("Assert sign up prompt is shown", async () => {
      await expect(this.signUpPrompt).toHaveCSS("opacity", "1");
      for (const message of SIGN_UP_PROMPT_MESSAGES) {
        await expect(this.signUpPrompt.getByText(message)).toBeVisible();
      }
      await expect(this.promptSignUpLink).toBeVisible();
      await expect(this.promptSignInLink).toBeVisible();
    });
  }

  async clickPromptSignUp() {
    await this.step('Click "Free sign up" button in the prompt', async () => {
      await this.promptSignUpLink.click();
    });
  }

  async clickPromptSignIn() {
    await this.step('Click "Sign In" link in the prompt', async () => {
      await this.promptSignInLink.click();
    });
  }

  async clickHeaderSignUp() {
    await this.step('Click "Free sign up" button in the header', async () => {
      await this.headerSignUpLink.click();
    });
  }

  async clickViewMore() {
    await this.step('Click "View N more candidates" button', async () => {
      await this.viewMoreLink.click();
    });
  }

  async assertSignUpPromptNotDisplayed() {
    await this.step("Assert sign up prompt is not displayed", async () => {
      await expect(this.signUpPrompt).toHaveCount(0);
    });
  }
}
