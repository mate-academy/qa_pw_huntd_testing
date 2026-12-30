import { test as base } from "@playwright/test";
import { TopCompaniesPage } from "../../src/ui/pages/TopCompaniesPage";

export const test = base.extend({
  topCompaniesPage: async ({ page }, use) => {
    const topCompaniesPage = new TopCompaniesPage(page);
    await use(topCompaniesPage);
  },
});
