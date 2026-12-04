import { BaseComponent } from '../BaseComponent';
import { expect } from '@playwright/test';

/**
 * Выпадающий список профиля: роли, технологии, опыт, английский.
 * Плюс справа от поля ролей остаётся доступным, когда подсказка перекрывает само поле.
 */
export class SelectField extends BaseComponent {
  #root;
  #input;
  #menu;

  constructor(page, userId, inputId, root = page) {
    super(page, userId);

    this.#root = root.locator(`[for="${inputId}"]`).locator('..');
    this.#input = root.locator(`#${inputId}`);
    // Меню react-select рисуется вне формы.
    this.#menu = page.locator('.select__menu');
  }

  get root() {
    return this.#root;
  }

  get input() {
    return this.#input;
  }

  get menu() {
    return this.#menu;
  }

  tags() {
    return this.#root.locator('.select__multi-value__label');
  }

  tag(name) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    return this.#root.locator('.select__multi-value').filter({
      hasText: new RegExp(`^${escaped}$`),
    });
  }

  options() {
    return this.#menu.locator('.select__option');
  }

  async openByPlus() {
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

  async fill(query) {
    await this.#input.fill(query);
  }

  async type(query) {
    await this.#input.pressSequentially(query);
  }

  async choose(name) {
    await this.options().getByText(name, { exact: true }).click({ timeout: 5000 });
  }

  async searchTechnologies(query) {
    const response = this.page.waitForResponse((res) => {
      if (!res.url().includes('/graphql')) {
        return false;
      }

      try {
        const body = JSON.parse(res.request().postData() || '');
        return body.operationName === 'technologies' && body.variables?.query === query;
      } catch {
        return false;
      }
    });

    await this.#input.fill(query);
    await response;
  }

  async selectByPlus(name) {
    await this.openByPlus();
    await this.fill(name);
    await this.choose(name);
    await expect(this.tag(name)).toBeVisible();
    await this.page.keyboard.press('Escape');
  }

  async selectByControl(name) {
    await this.openByControl();
    await this.fill(name);
    await this.choose(name);
    await expect(this.tag(name)).toBeVisible();
    await this.page.keyboard.press('Escape');
  }

  async selectTechnology(name) {
    await this.#input.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    await this.searchTechnologies(name);
    await this.choose(name);
    await expect(this.tag(name)).toBeVisible();
  }

  async closeIfOpen() {
    if (await this.#menu.isVisible()) {
      await this.page.keyboard.press('Escape');
      await expect(this.#menu).toBeHidden();
    }
  }

  async remove(name) {
    const remove = this.tag(name).locator('.select__multi-value__remove');
    await remove.scrollIntoViewIfNeeded();
    const box = await remove.boundingBox();
    await this.page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await expect(this.tag(name)).toBeHidden();
  }

  async clear() {
    await this.#root.locator('.select__clear-indicator').click();
  }

  async assertOptions(names) {
    await expect(this.options()).toHaveText(names);
  }

  async assertNoOptions() {
    await expect(this.#menu).toHaveText('No options');
  }

  async assertNoOptionRows() {
    await expect(this.options()).toHaveCount(0);
  }

  async assertOption(name) {
    await expect(this.options().getByText(name, { exact: true })).toBeVisible();
  }

  async assertOptionHidden(name) {
    await expect(this.options().getByText(name, { exact: true })).toHaveCount(0);
  }

  async assertTags(names) {
    await expect(this.tags()).toHaveText(names);
  }

  async assertSingleValue(text) {
    await expect(this.#root.locator('.select__single-value')).toHaveText(text);
  }

  async assertPlaceholder(text) {
    await expect(this.#root.locator('.select__placeholder')).toHaveText(text);
  }

  async assertEmptyInput() {
    await expect(this.#input).toHaveValue('');
  }
}
