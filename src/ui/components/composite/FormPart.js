import { expect } from '@playwright/test';

/**
 * Composite. Лист и ветка отвечают на одни и те же fill(data) и assertVisible().
 * Незаданное поле лист пропускает, поэтому частичная форма заполняется тем же вызовом.
 */
export class TextField {
  #input;
  #key;

  constructor(input, key) {
    this.#input = input;
    this.#key = key;
  }

  async fill(data = {}) {
    const value = data[this.#key];

    if (value === undefined) {
      return;
    }

    await this.#input.fill(value);
  }

  async assertVisible() {
    await expect(this.#input).toBeVisible();
  }
}

export class FormComposite {
  #parts;

  constructor(parts) {
    this.#parts = parts;
  }

  async fill(data = {}) {
    for (const part of this.#parts) {
      await part.fill(data);
    }
  }

  async assertVisible() {
    for (const part of this.#parts) {
      await part.assertVisible();
    }
  }
}
