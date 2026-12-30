import { test as base } from "@playwright/test";
import { JobsPage } from "../../src/ui/pages/jobs/JobsPage";

export const test = base.extend({
  jobsPage: async ({ page }, use) => {
    const jobsPage = new JobsPage(page);
    await use(jobsPage);
  },
});
