import { expect } from "@playwright/test";
import { BasePage } from "./BasePage";
import {
  TOP_COMPANIES_COUNT,
  TOP_COMPANIES_STEP,
} from "../constants/publicPages";

export class TopCompaniesPage extends BasePage {
  _url = "/web3-companies";
  _title = "Top 100 web3 companies";

  async assertCompanyRowsVisible() {
    await this.step(
      `Assert company counters ${TOP_COMPANIES_STEP}/${TOP_COMPANIES_COUNT} ... ${TOP_COMPANIES_COUNT}/${TOP_COMPANIES_COUNT} are visible`,
      async () => {
        await expect(this.page.getByText(/join the future/i)).toBeVisible();
        for (
          let n = TOP_COMPANIES_STEP;
          n <= TOP_COMPANIES_COUNT;
          n += TOP_COMPANIES_STEP
        ) {
          await expect(
            this.page.getByText(`${n}/${TOP_COMPANIES_COUNT}`, { exact: true }),
          ).toBeVisible();
        }
      },
    );
  }

  get companyLinks() {
    return this.page.locator(
      '[class*="Web3Companies_companyWrapper"] a[href^="/jobs/company/"]',
    );
  }

  companyLink(slug) {
    return this.page.locator(
      `[class*="Web3Companies_companyWrapper"] a[href="/jobs/company/${slug}"]`,
    );
  }

  async assertCompanyLinks(expectedCount) {
    await this.step(
      `Assert ${expectedCount} companies with links to company pages`,
      async () => {
        await expect(this.companyLinks).toHaveCount(expectedCount);
        const hrefs = await this.companyLinks.evaluateAll((links) =>
          links.map((link) => link.getAttribute("href")),
        );
        for (const href of hrefs) {
          expect(href).toMatch(/^\/jobs\/company\/[\w.-]+$/);
        }
      },
    );
  }

  async clickCompany(slug) {
    await this.step(`Click "${slug}" company`, async () => {
      await expect(async () => {
        await this.companyLink(slug).first().click();
        await expect(this.page).toHaveURL(new RegExp(`/jobs/company/${slug}`), {
          timeout: 5000,
        });
      }).toPass({ timeout: 30000 });
    });
  }

  async assertCompanyUrl(slug) {
    await this.step(`Assert URL is the "${slug}" company page`, async () => {
      await expect(this.page).toHaveURL(new RegExp(`/jobs/company/${slug}`));
    });
  }

  async assertCompanyHeading(companyName) {
    await this.step(
      `Assert "${companyName}" jobs heading is visible`,
      async () => {
        await expect(
          this.page.getByRole("heading", {
            name: new RegExp(`Web3 jobs at ${companyName}`, "i"),
          }),
        ).toBeVisible();
      },
    );
  }
}
