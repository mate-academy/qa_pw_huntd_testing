import { expect } from "@playwright/test";
import { BaseComponent } from "../BaseComponent";
import { JobCardComponent } from "./JobCardComponent";

export class JobListComponent extends BaseComponent {
  constructor(page, userId = 0) {
    super(page, page.locator("body"), userId);
  }

  get cards() {
    return this.root.locator("li").filter({
      has: this.page.locator("button", { hasText: /1-click apply/i }),
    });
  }

  async clickFirstJobApply() {
    await this.step('Click "1-Click apply" on the first job', async () => {
      await expect(this.cards.first()).toBeVisible();
      const card = new JobCardComponent(
        this.page,
        this.cards.first(),
        this.userId,
      );
      await card.applyButton.click();
    });
  }
}
