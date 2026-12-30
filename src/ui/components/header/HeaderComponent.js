import { expect } from "@playwright/test";
import { BaseComponent } from "../BaseComponent";
import { HeaderNavComponent } from "./HeaderNavComponent";
import { UserMenuComponent } from "./UserMenuComponent";
import { GuestActionsComponent } from "./GuestActionsComponent";

export class HeaderComponent extends BaseComponent {
  constructor(page, userId = 0) {
    super(page, page.locator("header"), userId);
    this.logoLink = this.root.locator('a[href="/"]');

    this.nav = this.addChild(
      new HeaderNavComponent(
        page,
        this.root.locator('nav[class*="HeaderNav_nav"]'),
        userId,
      ),
    );

    this.guestActions = new GuestActionsComponent(
      page,
      this.root.locator('[class*="HeaderAuthButtons_authButtonsContainer"]'),
      userId,
    );

    this.userMenu = new UserMenuComponent(
      page,
      this.root.locator('[class*="HeaderUserBlock_userBlockWrapper"]'),
      userId,
    );
  }

  get forCompaniesSwitch() {
    return this.root.getByRole("button", {
      name: "For companies",
      exact: true,
    });
  }

  get forEngineersSwitch() {
    return this.root.getByRole("button", {
      name: "For engineers",
      exact: true,
    });
  }

  async clickForCompanies() {
    await this.step('Click "For companies" switch', async () => {
      await this.forCompaniesSwitch.click();
    });
  }

  async assertSwitchActive(name) {
    await this.step(`Assert "${name}" switch is active`, async () => {
      const active =
        name === "For companies"
          ? this.forCompaniesSwitch
          : this.forEngineersSwitch;
      await expect(active).toHaveClass(/is-active/);
    });
  }

  async clickLogo() {
    await this.step(`Click "Logo"`, async () => {
      await this.logoLink.click();
    });
  }

  async assertSignedIn() {
    await this.step("Assert user is Signed In", async () => {
      await expect(this.userMenu.root, "Profile menu is visible").toBeVisible();
      await expect(
        this.guestActions.root,
        "Sign In and Sign up buttons are hidden",
      ).toBeHidden();
    });
  }

  async assertSignedOut() {
    await this.step("Assert user is Signed Out", async () => {
      await expect(this.userMenu.root, "Profile menu is hidden").toBeHidden();
      await expect(
        this.guestActions.root,
        "Sign In and Sign up buttons are visible",
      ).toBeVisible();
    });
  }

  async assertOwnElementsVisible() {
    await expect(this.logoLink, "Huntd logo is visible").toBeVisible();
  }

  async assertNavLinksAbsent() {
    await this.step("Assert navigation links are not displayed", async () => {
      await expect(this.nav.candidatesLink).toHaveCount(0);
      await expect(this.nav.jobsLink).toHaveCount(0);
      await expect(this.nav.chatsLink).toHaveCount(0);
    });
  }

  async assertWizardElementsOnly() {
    await this.step(
      'Assert header shows only "Huntd" logo and "Profile"',
      async () => {
        await this.assertElementVisible(
          this.root.locator("img, svg").first(),
          "logo",
        );
        await this.assertProfileButtonVisible();
        await this.assertNavLinksAbsent();
      },
    );
  }

  async assertLogoVisible() {
    await this.step("Assert logo is visible", async () => {
      await expect(this.logoLink).toBeVisible();
    });
  }

  async assertSwitchesVisible() {
    await this.step(
      'Assert "For companies" and "For engineers" switches are visible',
      async () => {
        await expect(this.forCompaniesSwitch).toBeVisible();
        await expect(this.forEngineersSwitch).toBeVisible();
      },
    );
  }

  async assertNavLinksVisible() {
    await this.step(
      'Assert "Candidates" and "Jobs" links are visible',
      async () => {
        await expect(this.nav.candidatesLink).toBeVisible();
        await expect(this.nav.jobsLink).toBeVisible();
      },
    );
  }

  async assertChatsLinkVisible() {
    await this.step('Assert "Chats" link is visible', async () => {
      await expect(this.nav.chatsLink).toBeVisible();
    });
  }

  async assertSignInLinkVisible() {
    await this.step('Assert "Sign in" link is visible', async () => {
      await expect(
        this.root.getByRole("link", { name: /^sign in$/i }),
      ).toBeVisible();
    });
  }

  async assertSignUpLinkVisible() {
    await this.step('Assert "Sign up" link is visible', async () => {
      await expect(
        this.root.getByRole("link", { name: /^sign up$/i }),
      ).toBeVisible();
    });
  }

  async assertProfileButtonVisible() {
    await this.step('Assert "Profile" button is visible', async () => {
      await expect(this.userMenu.profileButton).toBeVisible();
    });
  }

  async assertGuestActionsHidden() {
    await this.step(
      'Assert "Sign in" and "Sign up" buttons are hidden',
      async () => {
        await expect(this.guestActions.root).toBeHidden();
      },
    );
  }

  async assertGuestElementsVisible() {
    await this.step(
      "Assert header elements for not signed in user",
      async () => {
        await this.assertLogoVisible();
        await this.assertSwitchesVisible();
        await this.assertNavLinksVisible();
        await this.assertSignInLinkVisible();
        await this.assertSignUpLinkVisible();
      },
    );
  }

  async assertSignedInElementsVisible() {
    await this.step("Assert header elements for signed in user", async () => {
      await this.assertLogoVisible();
      await this.assertNavLinksVisible();
      await this.assertChatsLinkVisible();
      await this.assertProfileButtonVisible();
      await this.assertGuestActionsHidden();
    });
  }
}
