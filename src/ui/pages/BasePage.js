import { expect } from "@playwright/test";
import { testStep } from "../../common/helpers/pw";
import { HeaderComponent } from "../components/header/HeaderComponent";
import { FooterComponent } from "../components/footer/FooterComponent";

export class BasePage {
  _url;
  _title;

  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
    this.header = new HeaderComponent(page, userId);
    this.footer = new FooterComponent(page, userId);
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  _pageName() {
    return this.constructor.name.replace("Page", "");
  }

  url() {
    if (this._url) {
      return this._url;
    } else {
      throw new Error(`The property '_url' must be implemented`);
    }
  }

  async open(directUrl = undefined) {
    await this.step(`Open ${this._pageName()} page`, async () => {
      const url = directUrl ? directUrl : this.url();
      await this.page.goto(url, { waitUntil: "domcontentloaded" });
    });
  }

  getCurrentPageUrl() {
    return this.page.url();
  }

  async assertOpened() {
    await this.step(`Assert ${this._pageName()} page is opened`, async () => {
      await expect(this.page).toHaveURL(new RegExp(this.url()));
    });
  }

  titleText() {
    if (this._title) {
      return this._title;
    } else {
      throw new Error(`The property '_title' must be implemented`);
    }
  }

  get title() {
    return this.page.getByRole("heading", { name: this.titleText(), level: 1 });
  }

  async assertTitleVisible() {
    await this.step(
      `Assert "${this.titleText()}" title is visible`,
      async () => {
        await expect(this.title).toBeVisible();
      },
    );
  }

  async goBack() {
    await this.step("Click browser Back button", async () => {
      await this.page.goBack();
    });
  }

  async assertUrlMatches(pattern) {
    await this.step(`Assert URL matches ${pattern}`, async () => {
      await expect(this.page).toHaveURL(pattern);
    });
  }

  async assertTargetPageUrl(target, pattern) {
    await this.step(
      `Assert the opened page URL matches ${pattern}`,
      async () => {
        await expect(target).toHaveURL(pattern);
      },
    );
  }

  async assertTextHidden(text) {
    await this.step(`Assert "${text}" text is not displayed`, async () => {
      await expect(this.page.getByText(text)).toBeHidden();
    });
  }

  async assertTextVisible(text, options = {}) {
    await this.step(`Assert "${text}" text is visible`, async () => {
      await expect(this.page.getByText(text, options).first()).toBeVisible();
    });
  }

  async assertButtonVisible(name, options = {}) {
    await this.step(`Assert "${name}" button is visible`, async () => {
      await expect(
        this.page.getByRole("button", { name, ...options }),
      ).toBeVisible();
    });
  }

  async assertTextboxVisible(name) {
    await this.step(`Assert "${name}" field is visible`, async () => {
      await expect(this.page.getByRole("textbox", { name })).toBeVisible();
    });
  }

  async assertHeadingVisible(name, options = {}) {
    await this.step(`Assert "${name}" heading is visible`, async () => {
      await expect(
        this.page.getByRole("heading", { name, ...options }),
      ).toBeVisible();
    });
  }

  async assertLinkVisible(name) {
    await this.step(`Assert "${name}" link is visible`, async () => {
      await expect(this.page.getByRole("link", { name })).toBeVisible();
    });
  }

  async assertElementVisible(locator, description) {
    await this.step(`Assert ${description} is visible`, async () => {
      await expect(locator).toBeVisible();
    });
  }
}
