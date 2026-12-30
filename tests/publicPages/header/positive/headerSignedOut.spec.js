import { test } from "../../../_fixtures/fixtures";

test("TC-HEAD-006: Header elements are displayed for signed out user", async ({
  jobsPage,
}) => {
  await jobsPage.open();
  await jobsPage.assertOpened();
  await jobsPage.header.assertVisible();
  await jobsPage.header.assertSignedOut();
});
