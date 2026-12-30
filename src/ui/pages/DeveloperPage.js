import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { FILTER_LABELS } from "../constants/candidates";
import { SignUpPromptModal } from "../components/modal/SignUpPromptModal";

export class DeveloperPage extends BasePage {
  _title = "Candidates";

  constructor(page, slug, userId = 0) {
    super(page, userId);
    this._url = `/developers/${slug}`;
    this.signUpPrompt = new SignUpPromptModal(page, userId);
  }

  get candidateCards() {
    return this.page.locator('[class*="CandidateProfileCard_profileCard"]');
  }

  get firstCard() {
    return this.candidateCards.first();
  }

  get counter() {
    return this.page
      .getByText(/^\d+ anonymous candidates$/)
      .filter({ visible: true })
      .first();
  }

  get filtersForm() {
    return this.page
      .locator('form[class*="Filters_form"]')
      .filter({ visible: true });
  }

  startChatButton(card) {
    return card.getByRole("button", { name: "Start chat" });
  }

  showExperienceButton(card) {
    return card.getByRole("button", { name: "Show experience" });
  }

  hideExperienceButton(card) {
    return card.getByRole("button", { name: "Hide experience" });
  }

  experienceDetails(card) {
    return card.getByText("Ready to work");
  }

  skillTag(card, skill) {
    return card
      .locator('[class*="ProfileInfo_tagsContainer"]')
      .getByText(skill, { exact: true })
      .first();
  }

  async assertCardContains(card, pattern) {
    await this.step(`Assert the card contains ${pattern}`, async () => {
      await expect(card).toContainText(pattern);
    });
  }

  async assertSkillTagAttached(card, skill) {
    await this.step(`Assert the card has the "${skill}" skill`, async () => {
      await expect(this.skillTag(card, skill)).toBeAttached();
    });
  }

  async assertCardInfo(card, skill) {
    await this.step("Assert the candidate card information", async () => {
      await this.assertCardContains(card, /year/i);
      await this.assertCardContains(card, /\$\d/);
      await this.assertCardContains(card, "Core technical skills");
      await this.assertSkillTagAttached(card, skill);
      await this.assertElementVisible(
        this.startChatButton(card),
        '"Start chat" button',
      );
      await this.assertElementVisible(
        this.showExperienceButton(card),
        '"Show experience" button',
      );
    });
  }

  async assertPageDisplayed(skill) {
    await this.step("Assert Hire developer page is displayed", async () => {
      await this.assertTitleVisible();
      await expect(this.counter).toBeVisible();
      await expect(this.firstCard).toBeVisible();
      await this.assertCardInfo(this.firstCard, skill);
    });
  }

  async assertListDisplayed() {
    await this.step("Assert candidates list is displayed", async () => {
      await this.assertTitleVisible();
      await expect(this.counter).toBeVisible();
      await expect(this.firstCard).toBeVisible();
    });
  }

  async assertFiltersAndSkill(skill) {
    await this.step(`Assert "${skill}" is preselected in filters`, async () => {
      for (const label of FILTER_LABELS) {
        await expect(
          this.filtersForm.getByText(label, { exact: true }).first(),
        ).toBeVisible();
      }
      await expect(
        this.filtersForm.locator('[class*="select__multi-value__label"]', {
          hasText: skill,
        }),
      ).toBeVisible();

      await expect(this.firstCard).toBeVisible();
      const count = await this.candidateCards.count();
      for (let i = 0; i < count; i++) {
        await expect(
          this.skillTag(this.candidateCards.nth(i), skill),
        ).toBeAttached();
      }
    });
  }

  async clickStartChat() {
    await this.step('Click "Start chat" on the first candidate', async () => {
      await this.startChatButton(this.firstCard).click();
    });
  }

  async clickShowExperience() {
    await this.step('Click "Show experience"', async () => {
      await this.showExperienceButton(this.firstCard).click();
    });
  }

  async clickHideExperience() {
    await this.step('Click "Hide experience"', async () => {
      await this.hideExperienceButton(this.firstCard).click();
    });
  }

  async assertExperienceShown() {
    await this.step("Assert experience details are shown", async () => {
      await expect(this.experienceDetails(this.firstCard)).toBeVisible();
      await expect(this.hideExperienceButton(this.firstCard)).toBeVisible();
    });
  }

  async assertExperienceHidden() {
    await this.step("Assert experience details are hidden", async () => {
      await expect(this.experienceDetails(this.firstCard)).toBeHidden();
      await expect(this.showExperienceButton(this.firstCard)).toBeVisible();
    });
  }
}
