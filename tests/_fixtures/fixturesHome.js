import { test as base } from "@playwright/test";
import { HomePage } from "../../src/ui/pages/HomePage";
import { ForCompaniesPage } from "../../src/ui/pages/ForCompaniesPage";
import { PricingPage } from "../../src/ui/pages/PricingPage";
import { AboutUsPage } from "../../src/ui/pages/AboutUsPage";
import { SalariesPage } from "../../src/ui/pages/SalariesPage";

export const test = base.extend({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },

  forCompaniesPage: async ({ page }, use) => {
    const forCompaniesPage = new ForCompaniesPage(page);
    await use(forCompaniesPage);
  },

  pricingPage: async ({ page }, use) => {
    const pricingPage = new PricingPage(page);
    await use(pricingPage);
  },

  aboutUsPage: async ({ page }, use) => {
    await use(new AboutUsPage(page));
  },

  salariesPage: async ({ page }, use) => {
    await use(new SalariesPage(page));
  },
});
