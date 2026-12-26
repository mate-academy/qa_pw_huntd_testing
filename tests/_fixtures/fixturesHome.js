import { test as base } from "@playwright/test";
import { HomePage } from "../../src/ui/pages/HomePage";
import { ForCompaniesPage } from "../../src/ui/pages/ForCompaniesPage";

export const test = base.extend({
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },

  forCompaniesPage: async ({ page }, use) => {
    const forCompaniesPage = new ForCompaniesPage(page);
    await use(forCompaniesPage);
  },
});
