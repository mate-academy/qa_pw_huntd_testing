import { expect } from "@playwright/test";
import { BaseComponent } from "../BaseComponent";

export class InputField extends BaseComponent {
  constructor(page, root, fieldName, userId = 0) {
    super(page, root, userId);
    this.fieldName = fieldName;
    this.input = this.root.locator('input:not([type="checkbox"])');
    this.error = this.root.locator('[class*="FormField_metaBlock"]');
  }

  _componentName() {
    return this.fieldName;
  }

  async fill(value) {
    await this.step(`Fill "${this.fieldName}" field`, async () => {
      await this.input.fill(value);
    });
  }

  async assertErrorText(text) {
    await this.step(
      `Assert "${this.fieldName}" error is: "${text}"`,
      async () => {
        await expect(this.error, `${this.fieldName} error text`).toHaveText(
          text,
        );
      },
    );
  }

  async assertNoError() {
    await this.step(`Assert "${this.fieldName}" has no error`, async () => {
      await expect(
        this.error,
        `${this.fieldName} error is hidden`,
      ).toBeHidden();
    });
  }

  async assertValue(value) {
    await this.step(
      `Assert "${this.fieldName}" value is "${value}"`,
      async () => {
        await expect(this.input, `${this.fieldName} value`).toHaveValue(value);
      },
    );
  }
}
