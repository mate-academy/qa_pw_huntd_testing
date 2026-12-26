import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import {
  BENEFITS,
  COMPARE_COLUMNS,
  COMPARE_ROWS,
} from "../constants/forCompanies";

export class ForCompaniesPage extends BasePage {
  _url = "/for-companies";
  _title = "Hire handpicked A-Player engineers across the globe";

  get title() {
    return this.page.getByRole("heading", {
      name: /Hire handpicked A.Player engineers across the globe/,
    });
  }

  get hireEngineersButton() {
    return this.page.getByRole("link", { name: "Hire engineers", exact: true });
  }

  hireButton(name) {
    return this.page.getByRole("link", { name, exact: true });
  }

  get freeSignUpLink() {
    return this.header.root.getByRole("link", { name: "Free sign up" });
  }

  get candidateCards() {
    return this.page.locator('[class*="GlobeBlock_candidateCard"]');
  }

  get compareColumns() {
    return this.page.locator('li[class*="CompareBlock_heading"]');
  }

  get compareRows() {
    return this.page.locator('[class*="CompareBlock_slide"]');
  }

  async clickHireButton(name) {
    await this.step(`Click "${name}" button`, async () => {
      await this.hireButton(name).click();
    });
  }

  async clickFreeSignUp() {
    await this.step('Click "Free sign up" button in the header', async () => {
      await this.freeSignUpLink.click();
    });
  }

  async clickForEngineers() {
    await this.step('Click "For engineers" switch', async () => {
      await this.header.forEngineersSwitch.click();
    });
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
        await expect(this.freeSignUpLink).toBeVisible();
      },
    );
  }

  async assertAllSectionsVisible() {
    await this.step("Assert all page sections are visible", async () => {
      await this.assertTitleVisible();
      await this.header.assertSwitchActive("For companies");
      await this.assertContentVisible();

      await expect(this.candidateCards).toHaveCount(3);
      for (let i = 0; i < 3; i++) {
        const card = this.candidateCards.nth(i);
        await expect(card).toContainText(/engineer/i);
        await expect(card).toContainText(/years/i);
        await expect(card).toContainText(/\$\d/);
      }

      await expect(
        this.page.getByText(/the hard thing about hard things/i),
      ).toBeVisible();

      for (const benefit of BENEFITS) {
        await expect(
          this.page.getByText(benefit, { exact: true }),
        ).toBeVisible();
      }

      await expect(
        this.page.getByText(
          /What if you could hire top engineers in days, not months\?/,
        ),
      ).toBeVisible();
      await expect(this.hireButton("Hire top engineers")).toBeVisible();

      await expect(
        this.page.getByText("Free platform with no risks", { exact: true }),
      ).toBeVisible();
      await expect(this.hireButton("Hire now")).toBeVisible();
    });
  }

  async assertComparisonTable() {
    await this.step("Assert comparison table is displayed", async () => {
      await expect(this.compareColumns).toHaveText(COMPARE_COLUMNS);
      await expect(this.compareRows).toHaveCount(COMPARE_ROWS.length);

      for (let i = 0; i < COMPARE_ROWS.length; i++) {
        const row = this.compareRows.nth(i);
        await expect(row.locator("h4")).toHaveText(COMPARE_ROWS[i]);

        const cells = row.locator("li");
        await expect(cells).toHaveCount(COMPARE_COLUMNS.length);
        for (let j = 0; j < COMPARE_COLUMNS.length; j++) {
          await expect(cells.nth(j)).toHaveText(/\S/);
        }
      }
    });
  }
}
