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
}
