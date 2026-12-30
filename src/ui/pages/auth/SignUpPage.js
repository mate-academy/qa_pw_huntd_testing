import { BaseAuthPage } from "./BaseAuthPage";
import { PasswordField } from "../../components/form/PasswordField";
import { expect } from "@playwright/test";

export class SignUpPage extends BaseAuthPage {
  _url = "/sign-up";
  _title = "Welcome aboard!";
  _submitText = "Create account";

  constructor(page, userId = 0) {
    super(page, userId);
    this.repeatPasswordField = new PasswordField(
      page,
      this._fieldRoot("repeatPassword"),
      "Repeat password",
      userId,
    );
  }

  async signUp(user) {
    await this.step("Sign up user", async () => {
      await this.emailField.fill(user.email);
      await this.passwordField.fill(user.password);
      await this.repeatPasswordField.fill(user.password);
      await this.clickSubmit();
    });
  }

  get subtitle() {
    return this.page.getByText("Create an account", { exact: true });
  }

  async assertSubtitleVisible() {
    await this.step('Assert "Create an account" text is visible', async () => {
      await expect(this.subtitle).toBeVisible();
    });
  }

  get signInLink() {
    return this.page
      .getByText(/already have an account/i)
      .locator("..")
      .getByRole("link", { name: "Sign In", exact: true });
  }

  async clickSignInLink() {
    await this.step('Click "Sign In" link', async () => {
      await this.signInLink.click();
    });
  }

  async assertQueryParams(params) {
    await this.step("Assert Sign up page URL query parameters", async () => {
      await expect(this.page).toHaveURL(
        (url) =>
          url.pathname === "/sign-up" &&
          Object.entries(params).every(
            ([key, value]) => url.searchParams.get(key) === value,
          ),
      );
    });
  }
}
