import { BaseComponent } from "../BaseComponent";

export class GuestActionsComponent extends BaseComponent {
  constructor(page, root, userId = 0) {
    super(page, root, userId);
    this.signInLink = this.root.locator('a[href="/sign-in"]');
    this.signUpLink = this.root.locator('a[href="/sign-up"]');
  }

  async clickSignIn() {
    await this.step(`Click "Sign In" link`, async () => {
      await this.signInLink.click();
    });
  }

  async clickSignUp() {
    await this.step(`Click "Sign Up" link`, async () => {
      await this.signUpLink.click();
    });
  }
}
