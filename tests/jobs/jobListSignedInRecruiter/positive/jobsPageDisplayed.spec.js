import { test } from "../../../_fixtures/fixtures";

test("TC-JOBS-RSU-001: Jobs page is displayed for signed in recruiter", async ({
  signedInRecruiter,
  jobsPage,
}) => {
  await jobsPage.open();
  await jobsPage.header.assertSignedIn();
  await jobsPage.assertTitleVisible();
  await jobsPage.assertSignedInElementsVisible();
});
