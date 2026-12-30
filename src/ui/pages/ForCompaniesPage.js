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

  async assertCandidateCardsCount(count) {
    await this.step(
      `Assert ${count} candidate cards are displayed`,
      async () => {
        await expect(this.candidateCards).toHaveCount(count);
      },
    );
  }

  async assertCandidateCardContains(index, pattern) {
    await this.step(
      `Assert candidate card ${index + 1} contains ${pattern}`,
      async () => {
        await expect(this.candidateCards.nth(index)).toContainText(pattern);
      },
    );
  }

  async assertBenefitsVisible() {
    await this.step("Assert the benefits are visible", async () => {
      for (const benefit of BENEFITS) {
        await this.assertTextVisible(benefit, { exact: true });
      }
    });
  }

  async assertHireButtonVisible(name) {
    await this.step(`Assert "${name}" button is visible`, async () => {
      await expect(this.hireButton(name)).toBeVisible();
    });
  }

  async assertAllSectionsVisible() {
    await this.step("Assert all page sections are visible", async () => {
      await this.assertTitleVisible();
      await this.header.assertSwitchActive("For companies");
      await this.assertContentVisible();

      await this.assertCandidateCardsCount(3);
      for (let i = 0; i < 3; i++) {
        await this.assertCandidateCardContains(i, /engineer/i);
        await this.assertCandidateCardContains(i, /years/i);
        await this.assertCandidateCardContains(i, /\$\d/);
      }

      await this.assertTextVisible(/the hard thing about hard things/i);
      await this.assertBenefitsVisible();

      await this.assertTextVisible(
        /What if you could hire top engineers in days, not months\?/,
      );
      await this.assertHireButtonVisible("Hire top engineers");

      await this.assertTextVisible("Free platform with no risks", {
        exact: true,
      });
      await this.assertHireButtonVisible("Hire now");
    });
  }

  async assertCompareColumns() {
    await this.step("Assert comparison table columns", async () => {
      await expect(this.compareColumns).toHaveText(COMPARE_COLUMNS);
    });
  }

  async assertCompareRowsCount() {
    await this.step("Assert comparison table rows count", async () => {
      await expect(this.compareRows).toHaveCount(COMPARE_ROWS.length);
    });
  }

  async assertCompareRowName(index) {
    await this.step(`Assert comparison row ${index + 1} name`, async () => {
      await expect(this.compareRows.nth(index).locator("h4")).toHaveText(
        COMPARE_ROWS[index],
      );
    });
  }

  async assertCompareRowCells(index) {
    await this.step(`Assert comparison row ${index + 1} cells`, async () => {
      const cells = this.compareRows.nth(index).locator("li");
      await expect(cells).toHaveCount(COMPARE_COLUMNS.length);
      for (let j = 0; j < COMPARE_COLUMNS.length; j++) {
        await expect(cells.nth(j)).toHaveText(/\S/);
      }
    });
  }

  async assertComparisonTable() {
    await this.step("Assert comparison table is displayed", async () => {
      await this.assertCompareColumns();
      await this.assertCompareRowsCount();
      for (let i = 0; i < COMPARE_ROWS.length; i++) {
        await this.assertCompareRowName(i);
        await this.assertCompareRowCells(i);
      }
    });
  }
}
