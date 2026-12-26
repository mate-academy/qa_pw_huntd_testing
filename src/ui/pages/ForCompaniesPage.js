import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";

export class ForCompaniesPage extends BasePage {
  _url = "/for-companies";
  _title = "Hire handpicked A-Player engineers across the globe";

  get title() {
    return this.page.getByRole("heading", {
      name: /Hire handpicked A.Player engineers across the globe/,
    });
  }

  get hireEngineersButton() {
    return this.page.getByRole("link", { name: "Hire engineers" });
  }

  async assertContentVisible() {
    await this.step(
      'Assert "For companies" page content is visible',
      async () => {
        await expect(
          this.page.getByText(
            "Get instant access to the global pool of senior engineers looking for their next challenge",
          ),
        ).toBeVisible();
        await expect(this.hireEngineersButton).toBeVisible();
        await expect(
          this.header.root.getByRole("link", { name: "Free sign up" }),
        ).toBeVisible();
      },
    );
  }
}
