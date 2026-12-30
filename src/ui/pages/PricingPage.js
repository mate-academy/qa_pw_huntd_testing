import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import { FAQ_QUESTIONS, PRICING_BULLETS } from "../constants/pricing";

export class PricingPage extends BasePage {
  _url = "/pricing";
  _title = "Hunt Exclusive engineers & Pay for result";

  get title() {
    return this.page.getByRole("heading", {
      name: /Hunt Exclusive engineers & Pay for result/i,
    });
  }

  get seeEngineersLink() {
    return this.page.getByRole("link", { name: /^see engineers$/i });
  }

  get faqTitle() {
    return this.page.getByRole("heading", { name: "FAQ", exact: true });
  }

  get faqItems() {
    return this.page.locator('[class*="FAQ_faqItem"]');
  }

  get faqQuestions() {
    return this.page.locator('[class*="FAQ_question"]');
  }

  faqItem(question) {
    return this.faqItems.filter({ hasText: question }).first();
  }

  async assertFaqQuestions() {
    await this.step("Assert the FAQ questions", async () => {
      await expect(this.faqQuestions).toHaveText(FAQ_QUESTIONS);
    });
  }

  async assertPricingDisplayed() {
    await this.step("Assert Pricing page is displayed", async () => {
      await this.assertTitleVisible();
      await this.assertTextVisible(/Success fee per hire/i);
      await this.assertTextVisible(/one monthly salary \(one-time fee\)/i);

      for (const bullet of PRICING_BULLETS) {
        await this.assertTextVisible(bullet);
      }

      await this.assertElementVisible(
        this.seeEngineersLink,
        '"See engineers" link',
      );
      await this.assertElementVisible(this.faqTitle, "FAQ title");
      await this.assertFaqQuestions();
    });
  }

  async clickSeeEngineers() {
    await this.step('Click "See engineers" button', async () => {
      await this.seeEngineersLink.click();
    });
  }

  async clickQuestion(question) {
    await this.step(`Click "${question}" question`, async () => {
      await this.faqItem(question)
        .getByRole("button", { name: question })
        .click();
    });
  }

  async assertAnswerShown(question, answerStart) {
    await this.step(`Assert answer to "${question}" is shown`, async () => {
      await expect(this.faqItem(question).getByText(answerStart)).toBeVisible();
    });
  }

  async assertAnswerHidden(question, answerStart) {
    await this.step(`Assert answer to "${question}" is hidden`, async () => {
      await expect(this.faqItem(question).getByText(answerStart)).toBeHidden();
    });
  }

  async assertFaqInViewport() {
    await this.step('Assert "FAQ" title is in the viewport', async () => {
      await expect(this.faqTitle).toBeInViewport();
    });
  }

  async assertSeeEngineersLinkVisible() {
    await this.assertElementVisible(
      this.seeEngineersLink,
      '"See engineers" link',
    );
  }

  async assertFaqTitleVisible() {
    await this.assertElementVisible(this.faqTitle, "FAQ title");
  }
}
