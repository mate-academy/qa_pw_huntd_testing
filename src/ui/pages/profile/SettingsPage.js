import { expect } from "@playwright/test";
import { BasePage } from "../BasePage";
import { SOCIAL_PROVIDERS } from "../../constants/settings";

export class SettingsPage extends BasePage {
  _url = "/settings/social-profiles";

  tab(name) {
    return this.page.getByText(name, { exact: true }).first();
  }

  async clickTab(name) {
    await this.step(`Click "${name}" tab`, async () => {
      await this.tab(name).click();
    });
  }

  async assertSocialProfilesDisplayed() {
    await this.step("Assert Social profiles page elements", async () => {
      await expect(this.tab("Social profiles")).toBeVisible();
      await expect(this.tab("Change password")).toBeVisible();
      await expect(
        this.page.getByText("Connect your social profiles to log in faster"),
      ).toBeVisible();
      for (const name of SOCIAL_PROVIDERS) {
        await expect(this.page.getByText(`Sign in with ${name}`)).toBeVisible();
      }
      await expect(
        this.page.getByRole("button", { name: /^connect$/i }),
      ).toHaveCount(SOCIAL_PROVIDERS.length);
    });
  }

  async assertChangePasswordDisplayed() {
    await this.step("Assert Change password page elements", async () => {
      await expect(this.page).toHaveURL(/\/settings\/change-password/);
      await expect(this.page.getByText(/^\*( \*){7}$/)).toBeVisible();
      await expect(
        this.page.getByRole("button", { name: "Change password" }),
      ).toBeVisible();
    });
  }
}
