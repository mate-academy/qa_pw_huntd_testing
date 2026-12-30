import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class HomePage extends BasePage {
  _url = "/";

  async assertOpened() {
    await this.step(`Assert ${this._pageName()} page is opened`, async () => {
      await expect(this.page).toHaveURL(/^https?:\/\/[^/]+\/?(\?.*)?$/);
    });
  }

  get emailInput() {
    return this.page.getByPlaceholder("Email");
  }

  get getOffersButton() {
    return this.page.getByRole("button", { name: "Get offers" });
  }

  get socialButtons() {
    return this.page.getByRole("button", { name: /sign in with/i });
  }

  heading(name) {
    return this.page.getByRole("heading", { name });
  }

  async assertElementsVisible() {
    await this.step("Assert Home page elements are visible", async () => {
      await this.header.assertSignedOut();
      await expect(
        this.heading("Let remote Web3 startups make you an offer"),
      ).toBeVisible();

      await expect(
        this.page.getByText(
          "Create an anonymous profile, set your salary expectations and respond to offers Yes or No. Simple as that.",
        ),
      ).toBeVisible();

      await expect(this.heading("Get started")).toBeVisible();
      await expect(this.socialButtons).toHaveCount(3);
      await expect(this.emailInput).toBeVisible();
      await expect(this.getOffersButton).toBeVisible();

      await expect(this.heading("How it works")).toBeVisible();
      await expect(
        this.heading(/Get \$1k bonus as you.re hired/),
      ).toBeVisible();
      await expect(this.heading("Your unicorn is waiting")).toBeVisible();
      await expect(this.heading(/You.re a web2 dev/)).toBeVisible();
      await expect(this.heading("Engineers say about Huntd")).toBeVisible();

      await this.footer.assertDisplayed();
    });
  }

  async fillEmail(email) {
    await this.step(
      'Fill "Email" field in the "Get started" block',
      async () => {
        await this.emailInput.fill(email);
      },
    );
  }

  async clickGetOffers() {
    await this.step('Click "Get offers" button', async () => {
      await this.getOffersButton.click();
    });
  }

  async assertBrowserEmailMessage(text) {
    await this.step(
      `Assert browser validation message contains "${text}"`,
      async () => {
        const message = await this.emailInput.evaluate(
          (el) => el.validationMessage,
        );
        expect(message).toContain(text);
      },
    );
  }

  socialButton(provider) {
    return this.page.locator("button").filter({
      has: this.page.locator(`svg.icon-${provider}`),
    });
  }

  async clickSocialButton(provider) {
    await this.step(`Click "${provider}" sign up button`, async () => {
      await this.socialButton(provider).click();
    });
  }

  get howItWorksSteps() {
    return this.page.locator('[class*="HowItWorks_block__"]');
  }

  async assertHowItWorks() {
    await this.step('Assert "How it works" block', async () => {
      await expect(this.heading("How it works")).toBeVisible();
      await expect(this.howItWorksSteps).toHaveCount(3);
      for (const text of [
        "Create an anonymous profile",
        "Receive connections & chat with startups",
        /Hunt offers & earn pricey NFT as you.re hired/,
      ]) {
        await expect(
          this.howItWorksSteps.filter({ hasText: text }),
        ).toBeVisible();
      }
      await expect(this.howItWorksSteps.locator("a")).toHaveCount(0);
    });
  }

  async assertBonusBlock() {
    await this.step('Assert "$1k bonus" block', async () => {
      await expect(
        this.heading(/Get \$1k bonus as you.re hired/),
      ).toBeVisible();
      await expect(this.heading(/buy the NFT of your choice/)).toBeVisible();
      await expect(
        this.page.getByAltText("Non-fungible token example").first(),
      ).toBeVisible();
    });
  }

  get hotJobCards() {
    return this.page.locator('[class*="HotJobCard_jobCard"]');
  }

  async assertHotJobs() {
    await this.step('Assert "Your unicorn is waiting" jobs', async () => {
      await expect(this.heading("Your unicorn is waiting")).toBeVisible();
      await expect(
        this.page.getByText(
          /Join the next Discord, OpenSea, Coinbase or Ethereum/,
        ),
      ).toBeVisible();
      await expect(this.hotJobCards).toHaveCount(4);
      for (let i = 0; i < 4; i++) {
        const card = this.hotJobCards.nth(i);
        await expect(card.locator("img").first()).toBeVisible();
        await expect(card.getByRole("heading", { level: 3 })).toHaveText(/\S/);
        await expect(card.getByText(/\$\s?\d/)).toBeVisible();
        await expect(
          card.locator("button", { hasText: /^Apply$/ }),
        ).toBeVisible();
      }
    });
  }

  get discoverLink() {
    return this.page.getByRole("link", { name: "Discover", exact: true });
  }

  async clickDiscover() {
    await this.step('Click "Discover" button', async () => {
      await this.discoverLink.click();
    });
  }

  async clickFirstHotJobApply() {
    return await this.step('Click "Apply" on the first job', async () => {
      const card = this.hotJobCards.first();
      const title = await card.getByRole("heading", { level: 3 }).innerText();
      await card.locator("button", { hasText: /^Apply$/ }).click();
      return title;
    });
  }

  get reviewsNext() {
    return this.page.locator('[class*="Reviews_button"].next');
  }

  get reviewsPrev() {
    return this.page.locator('[class*="Reviews_button"].prev');
  }

  get activeReview() {
    return this.page.locator('[class*="Reviews_slide"].swiper-slide-active');
  }

  async clickReviewsNext() {
    await this.step("Click the right arrow in reviews", async () => {
      await this.reviewsNext.click();
    });
  }

  async clickReviewsPrev() {
    await this.step("Click the left arrow in reviews", async () => {
      await this.reviewsPrev.click();
    });
  }

  get reviewSlides() {
    return this.page.locator(
      '[class*="Reviews_slide"]:not(.swiper-slide-duplicate)',
    );
  }

  async activeReviewIndex() {
    return Number(
      await this.activeReview.getAttribute("data-swiper-slide-index"),
    );
  }

  async assertActiveReviewIndex(index) {
    await this.step(`Assert review number ${index} is displayed`, async () => {
      await expect(this.activeReview).toHaveAttribute(
        "data-swiper-slide-index",
        String(index),
      );
    });
  }

  async switchReview(direction, expectedIndex) {
    await this.step(`Click ${direction} arrow in reviews`, async () => {
      const button = direction === "next" ? this.reviewsNext : this.reviewsPrev;
      await expect(async () => {
        await button.click();
        await expect(this.activeReview).toHaveAttribute(
          "data-swiper-slide-index",
          String(expectedIndex),
          { timeout: 2000 },
        );
      }).toPass({ timeout: 15000 });
    });
  }

  async assertAppPromoVisible() {
    await this.step(
      'Assert "Stay in touch via the Huntd App" text is visible',
      async () => {
        await expect(
          this.page.getByText(/Stay in touch via the Huntd App/i),
        ).toBeVisible();
      },
    );
  }

  async assertEmailInputHidden() {
    await this.step('Assert "Email" input is hidden', async () => {
      await expect(this.emailInput).toBeHidden();
    });
  }

  async assertGetOffersButtonHidden() {
    await this.step('Assert "Get offers" button is hidden', async () => {
      await expect(this.getOffersButton).toBeHidden();
    });
  }

  async assertNoSocialButtons() {
    await this.step("Assert there are no social sign in buttons", async () => {
      await expect(this.socialButtons).toHaveCount(0);
    });
  }

  async assertSignedInElementsVisible() {
    await this.step("Assert Home page for a signed in user", async () => {
      await this.assertAppPromoVisible();
      await this.assertEmailInputHidden();
      await this.assertGetOffersButtonHidden();
      await this.assertNoSocialButtons();
      await this.assertHowItWorks();
    });
  }

  async assertSocialButtonVisible(provider) {
    await this.step(`Assert "${provider.name}" button is visible`, async () => {
      await expect(this.socialButton(provider.icon)).toBeVisible();
    });
  }

  async openSocialProvider(provider) {
    return await this.step(`Click "${provider.name}" button`, async () => {
      const popup = this.page.waitForEvent("popup");
      const navigation = this.page.waitForURL(provider.domain);
      await this.socialButton(provider.icon).click();

      const target = await Promise.race([
        popup,
        navigation.then(() => this.page),
      ]);
      await target.waitForURL(provider.domain);
      return target;
    });
  }
}
