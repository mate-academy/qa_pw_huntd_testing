import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class AboutUsPage extends BasePage {
  _url = "/about-us";
  _title = "Our team";

  get memberNames() {
    return this.page.locator('h2[class*="OurTeam_cardHeader"]');
  }

  get memberRoles() {
    return this.page.locator('[class*="OurTeam_cardJobTitle"]');
  }

  async assertTeamMembers(expectedCount) {
    await this.step(
      `Assert team has ${expectedCount} members with name and role`,
      async () => {
        await expect(this.memberNames).toHaveCount(expectedCount);
        await expect(this.memberRoles).toHaveCount(expectedCount);
        for (let i = 0; i < expectedCount; i++) {
          // first name and last name are on two lines: "Roman\nApostol"
          const fullName = await this.memberNames.nth(i).innerText();
          expect(fullName).toMatch(/^\S+\s+\S+$/);
          await expect(this.memberRoles.nth(i)).not.toBeEmpty();
        }
      },
    );
  }
}
