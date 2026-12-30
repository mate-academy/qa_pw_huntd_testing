import { test } from "../../../_fixtures/fixtures";

test("TC-JOBS-NSU-001: Jobs page is displayed", async ({ jobsPage }) => {
  await jobsPage.open();
  await jobsPage.assertTitleVisible();
  await jobsPage.assertElementsVisible();
});
