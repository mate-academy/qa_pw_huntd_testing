import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ChatsPage extends BasePage {
  _url = "/chats";

  tab(name) {
    return this.page.getByText(name, { exact: true });
  }

  get emptyTitle() {
    return this.page.getByText("No messages yet", { exact: true });
  }

  get emptyText() {
    return this.page.getByText("Here you will have conversations about hiring");
  }

  async clickTab(name) {
    await this.step(`Click "${name}" tab`, async () => {
      await this.tab(name).click();
    });
  }

  async assertTabsVisible() {
    await this.step('Assert "All" and "Archive" tabs are visible', async () => {
      await expect(this.tab("All")).toBeVisible();
      await expect(this.tab("Archive")).toBeVisible();
    });
  }

  async assertTabActive(name) {
    await this.step(`Assert "${name}" tab is active`, async () => {
      await expect(
        this.tab(name).locator(
          "xpath=ancestor-or-self::*[position()<=3][contains(@class,'ctive')]",
        ),
      ).toHaveCount(1);
    });
  }

  async assertEmptyState() {
    await this.step('Assert "No messages yet" is displayed', async () => {
      await expect(this.emptyTitle).toBeVisible();
    });
  }

  async assertAppBlock() {
    await this.step('Assert "Huntd App" block is displayed', async () => {
      await expect(
        this.page.getByRole("heading", { name: "Huntd App" }),
      ).toBeVisible();
      await expect(
        this.page.getByText(/available on the App Store and Play Market/i),
      ).toBeVisible();
    });
  }
}
