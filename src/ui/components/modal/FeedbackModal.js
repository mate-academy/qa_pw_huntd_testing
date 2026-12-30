import { expect } from "@playwright/test";
import { BaseComponent } from "../BaseComponent";

export class FeedbackModal extends BaseComponent {
  constructor(page, userId = 0) {
    super(page, page.getByRole("dialog"), userId);
  }

  get field() {
    return this.root.getByRole("textbox");
  }

  get sendButton() {
    return this.root.getByRole("button", { name: "Send" });
  }

  async assertSendDisabled() {
    await this.step('Assert "Send" button is disabled', async () => {
      await expect(this.sendButton).toBeDisabled();
    });
  }

  async assertSendEnabled() {
    await this.step('Assert "Send" button is enabled', async () => {
      await expect(this.sendButton).toBeEnabled();
    });
  }

  get closeButton() {
    return this.root.getByRole("button").filter({ hasNotText: "Send" });
  }

  async assertDisplayed() {
    await this.step(
      'Assert "Question / feedback" modal is displayed',
      async () => {
        await this.assertVisible();
        await this.assertElementVisible(
          this.root.getByText("Question / feedback?"),
          "modal title",
        );
        await this.assertElementVisible(
          this.root.getByText(/Got a question\? Have any feedback\?/),
          "modal description",
        );
        await this.assertElementVisible(this.field, "feedback field");
        await this.assertElementVisible(this.sendButton, '"Send" button');
        await this.assertElementVisible(this.closeButton, "close button");
      },
    );
  }

  async fill(text) {
    await this.step("Fill in the feedback field", async () => {
      await this.field.fill(text);
    });
  }

  async clickClose() {
    await this.step("Click close icon in the modal", async () => {
      await this.closeButton.click();
    });
  }

  async assertClosed() {
    await this.step("Assert modal is closed", async () => {
      await expect(this.root).toBeHidden();
    });
  }
}
