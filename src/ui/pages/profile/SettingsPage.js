import { expect } from "@playwright/test";
import { BasePage } from "../BasePage";
import {
  SOCIAL_PROVIDERS,
  CHANGE_PASSWORD_ERRORS,
} from "../../constants/settings";

export class SettingsPage extends BasePage {
  _url = "/settings/social-profiles";

  tab(name) {
    return this.page.getByText(name, { exact: true }).first();
  }

  get passwordFields() {
    return this.page.locator('input:not([type="checkbox"])');
  }

  errorAfterField(fieldIndex, message) {
    return this.passwordFields
      .nth(fieldIndex)
      .locator(`xpath=following::*[normalize-space(text())="${message}"][1]`);
  }

  async clickTab(name) {
    await this.step(`Click "${name}" tab`, async () => {
      await this.tab(name).click();
    });
  }

  async clickChangePassword() {
    await this.step('Click "Change password" button', async () => {
      await this.page.getByRole("button", { name: "Change password" }).click();
    });
  }

  async changePassword(
    currentPassword,
    newPassword,
    repeatPassword = newPassword,
  ) {
    await this.step("Fill the change password form and save", async () => {
      await this.passwordFields.nth(0).fill(currentPassword);
      await this.passwordFields.nth(1).fill(newPassword);
      await this.passwordFields.nth(2).fill(repeatPassword);
      await this.page.getByRole("button", { name: "Save changes" }).click();
    });
  }

  async clickSave() {
    await this.step('Click "Save changes" button', async () => {
      await this.page.getByRole("button", { name: "Save changes" }).click();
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

  async assertPasswordChanged() {
    await this.step('Assert "Password changed" message', async () => {
      await expect(this.page.getByText(/password changed/i)).toBeVisible();
    });
  }

  async assertRequiredErrors() {
    await this.step("Assert required field errors", async () => {
      await expect(
        this.page.getByText(CHANGE_PASSWORD_ERRORS.PASSWORD_REQUIRED),
      ).toHaveCount(2);
      await expect(
        this.errorAfterField(0, CHANGE_PASSWORD_ERRORS.PASSWORD_REQUIRED),
      ).toBeVisible();
      await expect(
        this.errorAfterField(1, CHANGE_PASSWORD_ERRORS.PASSWORD_REQUIRED),
      ).toBeVisible();
      await expect(
        this.errorAfterField(2, CHANGE_PASSWORD_ERRORS.REPEAT_PASSWORD),
      ).toBeVisible();
    });
  }

  async assertErrorDisplayed(message) {
    await this.step(`Assert "${message}" error`, async () => {
      await expect(this.page.getByText(message)).toBeVisible();
    });
  }
}
