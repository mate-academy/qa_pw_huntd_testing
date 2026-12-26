import { expect } from "@playwright/test";
import { BasePage } from "../BasePage";

export class CandidateProfilePage extends BasePage {
  _url = "/profile/candidate";
  _title = "Profile information";

  get title() {
    return this.page.getByRole("heading", { name: this.titleText() }).first();
  }

  async assertFirstStepDisplayed() {
    await this.step(
      'Assert "Profile information" step is displayed',
      async () => {
        await this.assertTitleVisible();
        await expect(
          this.page.getByText(
            "Hiring managers filter engineers based on this information",
          ),
        ).toBeVisible();

        for (const step of ["Role", "Expectations", "Experience", "Bio"]) {
          await expect(
            this.page.getByText(step, { exact: true }).first(),
          ).toBeVisible();
        }

        await expect(
          this.page.getByRole("textbox", { name: "Desired position" }),
        ).toBeVisible();

        await expect(
          this.page.getByRole("textbox", { name: "Desired roles" }),
        ).toBeVisible();

        await expect(
          this.page.getByRole("textbox", { name: /Core technical skills/ }),
        ).toBeVisible();

        await expect(
          this.page.getByRole("button", { name: "Save and continue" }),
        ).toBeVisible();
        await expect(
          this.header.root.getByText("Profile", { exact: true }),
        ).toBeVisible();
      },
    );
  }
}
