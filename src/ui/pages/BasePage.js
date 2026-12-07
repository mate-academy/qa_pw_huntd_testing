import { testStep, expect } from '../../common/helpers/pw';

export class BasePage {
  _url;

  constructor(page, userId) {
    this.page = page;
    this.userId = userId;
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  _pageName() {
    return this.constructor.name.replace('Page', '');
  }

  url() {
    if (this._url) {
      return this._url;
    } else {
      throw Error(`The property '_url' must be implemented`);
    }
  }

  async open(directUrl = undefined) {
    await this.step(`Open ${this._pageName()} page`, async () => {
      const url = directUrl ? directUrl : this.url();
      await this.page.goto(url);
    });
  }

  getCurrentPageUrl() {
    return this.page.url();
  }

  async assertOpened() {
    await this.step(`Assert ${this._pageName()} page is opened`, async () => {
      const expected = this._urlPattern ?? this.url();

      if (expected instanceof RegExp) {
        await expect(this.page).toHaveURL(expected);
        return;
      }

      await this.page.waitForURL(expected);
      await expect(this.page).toHaveURL(expected);
    });
  }

  /**
   * Гостя уводит на вход.
   * _signInFrom — путь, который сайт кладёт в redirectUrl. Без него проверяется только сам параметр.
   */
  async assertRedirectedToSignIn() {
    const suffix = this._signInFrom
      ? `${encodeURIComponent(encodeURIComponent(this._signInFrom))}$`
      : '';

    await this.step('Assert guest is sent to sign in', async () => {
      await expect(this.page).toHaveURL(new RegExp(`/sign-in\\?redirectUrl=${suffix}`));
    });
  }
}
