import { expect } from '@playwright/test';

/**
 * Composite. The list and the branch respond to the same fill(data) and assertVisible().
 * An undefined field of the list is skipped, so a partial form is filled with the same call.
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
