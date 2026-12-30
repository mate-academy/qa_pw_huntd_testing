import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class NotFoundPage extends BasePage {
  _url = "/some-unknown-page-123";
  _title = "404";

  async openAndGetStatus() {
    return await this.step("Open a not existing page", async () => {
      const response = await this.page.goto(this.url(), {
        waitUntil: "domcontentloaded",
      });
      return response.status();
    });
  }

  async assertStatus(actual, expected) {
    await this.step(`Assert response status is ${expected}`, async () => {
      expect(actual).toBe(expected);
    });
  }

  async assertMessageVisible() {
    await this.step(
      'Assert "This page could not be found." is visible',
      async () => {
        await expect(
          this.page.getByRole("heading", {
            name: "This page could not be found.",
          }),
        ).toBeVisible();
      },
    );
  }
}
