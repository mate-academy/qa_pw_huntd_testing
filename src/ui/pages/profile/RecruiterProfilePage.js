import { expect } from "@playwright/test";
import { BasePage } from "../BasePage";

export class RecruiterProfilePage extends BasePage {
  _url = "/profile/recruiter";
  _title = "Company details";

  get title() {
    return this.page.getByRole("heading", { name: this.titleText() }).first();
  }

  async assertFirstStepDisplayed() {
    await this.step('Assert "Company details" step is displayed', async () => {
      await this.assertTitleVisible();
      await expect(this.page.getByText("Not filled")).toBeVisible();

      for (const field of ["My role", "Company"]) {
        await expect(
          this.page.getByText(field, { exact: true }).first(),
        ).toBeVisible();
      }
      await expect(
        this.page.getByRole("button", { name: "Save and continue" }),
      ).toBeVisible();
      await expect(
        this.header.root.getByText("Profile", { exact: true }),
      ).toBeVisible();
    });
  }
}
