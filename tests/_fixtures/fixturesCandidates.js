import { test as base } from "@playwright/test";
import { CandidatesPage } from "../../src/ui/pages/CandidatesPage";

export const test = base.extend({
  candidatesPage: async ({ page }, use) => {
    const candidatesPage = new CandidatesPage(page);
    await use(candidatesPage);
  },
});
