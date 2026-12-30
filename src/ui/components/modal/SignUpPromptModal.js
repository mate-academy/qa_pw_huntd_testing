import { expect } from "@playwright/test";
import { BaseComponent } from "../BaseComponent";

export class SignUpPromptModal extends BaseComponent {
  constructor(page, userId = 0) {
    super(page, page.getByRole("dialog"), userId);
  }

  get closeButton() {
    return this.root.locator("button");
  }

  actionLink(name) {
    return this.root.getByRole("link", { name, exact: true });
  }

  async assertDisplayed({ title, message, action }) {
    await this.step(`Assert "${title}" modal is displayed`, async () => {
      await this.assertVisible();
      await this.assertElementVisible(
        this.root.getByRole("heading", { name: title }),
        `"${title}" heading`,
      );
      await this.assertElementVisible(
        this.root.getByText(message),
        "modal message",
      );
      await this.assertElementVisible(
        this.actionLink(action),
        `"${action}" action link`,
      );
      await this.assertElementVisible(this.closeButton, "close button");
    });
  }

  async assertClosed() {
    await this.step("Assert modal is closed", async () => {
      await expect(this.root).toBeHidden();
    });
  }

  async clickClose() {
    await this.step("Click close icon in the modal", async () => {
      await this.closeButton.click();
    });
  }

  async pressEscape() {
    await this.step("Press Escape key", async () => {
      await this.page.keyboard.press("Escape");
    });
  }

  async clickAction(name) {
    await this.step(`Click "${name}" in the modal`, async () => {
      await this.actionLink(name).click();
    });
  }
}
