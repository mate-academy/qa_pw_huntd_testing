import { expect } from "@playwright/test";
import { BaseComponent } from "../BaseComponent";

export class UserMenuComponent extends BaseComponent {
  constructor(page, root, userId = 0) {
    super(page, root, userId);
    this.profileButton = this.root.getByRole("button", {
      name: "Profile",
      exact: true,
    });
    this.signOutButton = this.root.getByRole("button", {
      name: "Sign out",
      exact: true,
    });
    this.profileStatus = this.root.locator(
      '[class*="ProfileLinkModule_profileStatus"]',
    );
  }

  async clickProfile() {
    await this.step(`Click "Profile" button`, async () => {
      await this.profileButton.click();
    });
  }

  async assertStatus(status) {
    await this.step(`Assert profile status is ${status}`, async () => {
      await expect(this.profileStatus).toHaveText(status);
    });
  }

  async clickSignOut() {
    await this.step(`Click "Sign out" button`, async () => {
      await expect(async () => {
        if (!(await this.signOutButton.isVisible())) {
          await this.profileButton.click();
        }
        await this.signOutButton.click({ timeout: 5000 });
      }).toPass({ timeout: 30000 });
    });
  }

  async assertSignOutVisible() {
    await this.step(`Assert "Sign out" option is visible`, async () => {
      await expect(this.signOutButton).toBeVisible();
    });
  }

  option(name) {
    return this.root.getByText(name, { exact: true });
  }

  async clickOption(name) {
    await this.step(`Click "${name}" in the profile menu`, async () => {
      await this.option(name).click();
    });
  }

  async assertOptionsVisible(names) {
    await this.step(
      `Assert profile menu options: ${names.join(", ")}`,
      async () => {
        for (const name of names) {
          await expect(this.option(name)).toBeVisible();
        }
      },
    );
  }

  async assertOptionsHidden(names) {
    await this.step(
      `Assert options are not in the menu: ${names.join(", ")}`,
      async () => {
        for (const name of names) {
          await expect(this.option(name)).toBeHidden();
        }
      },
    );
  }
}
