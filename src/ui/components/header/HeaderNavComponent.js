import { expect } from "@playwright/test";
import { BaseComponent } from "../BaseComponent";

export class HeaderNavComponent extends BaseComponent {
  constructor(page, root, userId = 0) {
    super(page, root, userId);
    this.candidatesLink = this.root.locator('a[href="/candidates"]');
    this.jobsLink = this.root.locator('a[href="/jobs"]');
    this.chatsLink = this.root.locator('a[href="/chats"]');
  }

  async clickCandidates() {
    await this.step("Click Candidates link", async () => {
      await this.candidatesLink.click();
    });
  }

  async clickJobs() {
    await this.step(`Click "Jobs" link`, async () => {
      await this.jobsLink.click();
    });
  }

  async clickChats() {
    await this.step(`Click "Chats" link`, async () => {
      await this.chatsLink.click();
    });
  }

  async assertLinkActive(linkName) {
    const links = {
      Candidates: this.candidatesLink,
      Jobs: this.jobsLink,
      Chats: this.chatsLink,
    };
    const link = links[linkName];
    if (!link) {
      throw new Error(
        `Unknown link "${linkName}". Use: ${Object.keys(links).join(", ")}`,
      );
    }
    await this.step(`Assert ${linkName} link is active`, async () => {
      await expect(link).toHaveClass(/is-active/);
    });
  }
}
