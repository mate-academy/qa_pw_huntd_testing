import { BaseComponent } from '../BaseComponent';
import { graphqlBody } from '../../../api/constants/queries/graphqlRequest';
import { expect } from '@playwright/test';

export class SelectField extends BaseComponent {
  #root;
  #input;
  #menu;

  constructor(page, userId, inputId) {
    super(page, userId);

    this.#root = page.locator(`[for="${inputId}"]`).locator('..');
    this.#input = page.locator(`#${inputId}`);
    this.#menu = page.locator('.select__menu');
  }

  get root() {
    return this.#root;
  }

  #tags() {
    return this.#root.locator('.select__multi-value__label');
  }

  #tag(name) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    return this.#root.locator('.select__multi-value').filter({
      hasText: new RegExp(`^${escaped}$`),
    });
  }

  async #openByPlus() {
    if (await this.#menu.isVisible()) {
      return;
    }

    const plus = this.#root.locator('.icon-plus');
    await plus.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    const box = await plus.boundingBox();
    await this.page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await expect(this.#menu).toBeVisible();
  }

  async openByControl() {
    const control = this.#root.locator('.select__control');
    await control.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    const box = await control.boundingBox();
    await this.page.mouse.click(box.x + 24, box.y + box.height / 2);
    await expect(this.#menu).toBeVisible();
  }

  async choose(name) {
    await this.#menu.locator('.select__option').getByText(name, { exact: true }).click({ timeout: 5000 });
  }

  async selectByPlus(name) {
    await this.#openByPlus();
    await this.#input.fill(name);
    await this.choose(name);
    await expect(this.#tag(name)).toBeVisible();
    await this.page.keyboard.press('Escape');
  }

  async selectTechnology(name) {
    await this.#input.evaluate((el) => el.scrollIntoView({ block: 'center' }));

    const response = this.page.waitForResponse((res) => {
      const body = graphqlBody(res.request());

      return body?.operationName === 'technologies' && body.variables?.query === name;
    });

    await this.#input.fill(name);
    await response;
    await this.choose(name);
    await expect(this.#tag(name)).toBeVisible();
  }

  async assertTags(names) {
    await expect(this.#tags()).toHaveText(names);
  }

  async assertSingleValue(text) {
    await expect(this.#root.locator('.select__single-value')).toHaveText(text);
  }
}
