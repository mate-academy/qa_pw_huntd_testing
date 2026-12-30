import { BaseAuthPage } from "./BaseAuthPage";
import { expect } from "@playwright/test";

export class SignInPage extends BaseAuthPage {
  _url = "/sign-in";
  _title = "Welcome Back!";
  _submitText = "Sign In";

  get signUpLink() {
    return this.page
      .getByText(/have an account/i)
      .locator("..")
      .getByRole("link", { name: "Sign up", exact: true });
  }

  get forgotPasswordLink() {
    return this.page.getByRole("link", { name: "Forgot password" });
  }

  async clickSignUpLink() {
    await this.step('Click "Sign up" link', async () => {
      await this.signUpLink.click();
    });
  }

  async clickForgotPasswordLink() {
    await this.step('Click "Forgot password" link', async () => {
      await this.forgotPasswordLink.click();
    });
  }

  get subtitle() {
    return this.page.getByText("Sign in to your account", { exact: true });
  }

  async assertSubtitleVisible() {
    await this.step(
      'Assert "Sign in to your account" text is visible',
      async () => {
        await expect(this.subtitle).toBeVisible();
      },
    );
  }

  async assertRedirectedFrom(path) {
    await this.step(`Assert redirected to Sign in from "${path}"`, async () => {
      await expect(this.page).toHaveURL(
        new RegExp(
          `/sign-in\\?redirectUrl=${encodeURIComponent(encodeURIComponent(path))}`,
        ),
      );
    });
  }

  socialButton(provider) {
    return this.page
      .locator('button[class*="socialButton"]')
      .filter({ has: this.page.locator(`svg.icon-${provider.icon}`) });
  }

  async assertSocialButtonVisible(provider) {
    await this.step(`Assert "${provider.name}" button is visible`, async () => {
      await expect(this.socialButton(provider)).toBeVisible();
    });
  }

  async clickSocialButton(provider) {
    return await this.step(`Click "${provider.name}" button`, async () => {
      const popup = this.page.waitForEvent("popup");
      const navigation = this.page.waitForURL(provider.domain);
      await this.socialButton(provider).click();

      const target = await Promise.race([
        popup,
        navigation.then(() => this.page),
      ]);
      await target.waitForURL(provider.domain);
      return target;
    });
  }

  async assertSocialPageOpened(target, provider) {
    await this.step(`Assert ${provider.name} page is opened`, async () => {
      await expect(target).toHaveURL(provider.domain);
    });
  }
}
