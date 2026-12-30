import { test } from "../../../_fixtures/fixtures";

test(`TC-HEAD-002: Open "Jobs" page from the header`, async ({
  homePage,
  jobsPage,
}) => {
  await homePage.open();
  await homePage.header.nav.clickJobs();
  await jobsPage.assertOpened();
  await jobsPage.assertTitleVisible();
});
