import { BaseComponent } from "../BaseComponent";
import { expect } from "@playwright/test";

export class FooterComponent extends BaseComponent {
  constructor(page, userId = 0) {
    super(page, page.locator("footer"), userId);
  }

  get viewTop100Button() {
    return this.root.getByRole("link", { name: "View top 100" });
  }

  companyLink(slug) {
    return this.root.locator(`a[href="/jobs/company/${slug}"]`);
  }

  async clickViewTop100() {
    await this.step('Click "View top 100" button', async () => {
      await this.viewTop100Button.click();
    });
  }

  async clickCompany(slug) {
    await this.step(`Click "${slug}" company`, async () => {
      await this.companyLink(slug).click();
    });
  }

  linkByName(name) {
    return this.root.getByRole("link", { name, exact: true });
  }

  async clickLink(name) {
    await this.step(`Click "${name}" footer link`, async () => {
      await this.linkByName(name).click();
    });
  }

  async assertLinkHref(name, href) {
    await this.step(`Assert "${name}" link points to ${href}`, async () => {
      await expect(this.linkByName(name)).toHaveAttribute("href", href);
    });
  }

  async assertLinkOpensInNewTab(name) {
    await this.step(`Assert "${name}" link opens in a new tab`, async () => {
      await expect(this.linkByName(name)).toHaveAttribute("target", "_blank");
    });
  }

  async assertPdfAvailable(path) {
    await this.step(`Assert ${path} is an available PDF document`, async () => {
      const response = await this.page.request.get(path);
      expect(response.status()).toBe(200);
      expect(response.headers()["content-type"]).toContain("application/pdf");
    });
  }

  socialLink(title) {
    return this.root.getByTitle(title, { exact: true });
  }

  async clickSocialLink(title) {
    await this.step(`Click "${title}" social link`, async () => {
      await this.socialLink(title).click();
    });
  }

  async assertDisplayed({ withTopCompanies = true } = {}) {
    await this.step("Assert footer is displayed with all blocks", async () => {
      await expect(this.root).toBeVisible();

      if (withTopCompanies) {
        await expect(this.root.getByText(/join the future/i)).toBeVisible();
        await expect(
          this.root.getByRole("heading", { name: "Top 100 web3 companies" }),
        ).toBeVisible();
        await expect(this.viewTop100Button).toBeVisible();
      }

      for (const heading of [
        "Hire Web3 Developer",
        "Remote Web3 jobs",
        "Remote Web3 Salaries",
      ]) {
        await expect(
          this.root.getByRole("heading", { name: heading, exact: true }),
        ).toBeVisible();
      }

      for (const link of [
        "Terms of use",
        "Cookies policy",
        "Privacy policy",
        "About us",
        "FAQs",
        "Pricing",
      ]) {
        await expect(this.linkByName(link)).toBeVisible();
      }

      await expect(
        this.root.getByText(`All rights reserved. ${new Date().getFullYear()}`),
      ).toBeVisible();
    });
  }
}
