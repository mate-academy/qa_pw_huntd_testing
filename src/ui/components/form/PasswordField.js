import { expect } from "@playwright/test";
import { InputField } from "./InputField";

export class PasswordField extends InputField {
  constructor(page, root, fieldName, userId = 0) {
    super(page, root, fieldName, userId);
    this.visibilityToggle = this.root.getByTitle("Toggle");
  }

  async toggleVisibility() {
    await this.step(`Click "${this.fieldName}" visibility toggle`, async () => {
      await this.visibilityToggle.click();
    });
  }

  async assertPasswordHidden() {
    await this.step(`Assert "${this.fieldName}" value is hidden`, async () => {
      await expect(
        this.input,
        `${this.fieldName} input type is "password"`,
      ).toHaveAttribute("type", "password");
    });
  }

  async assertPasswordShown() {
    await this.step(`Assert "${this.fieldName}" value is shown`, async () => {
      await expect(
        this.input,
        `${this.fieldName} input type is "text"`,
      ).toHaveAttribute("type", "text");
    });
  }
}
