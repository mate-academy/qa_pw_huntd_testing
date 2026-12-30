import { test } from "../../../_fixtures/fixtures";

test("TC-JOBS-SU-001: Jobs page is displayed for signed in candidate", async ({
  signedInCandidate,
  jobsPage,
}) => {
  await jobsPage.open();
  await jobsPage.header.assertSignedIn();
  await jobsPage.assertTitleVisible();
  await jobsPage.assertSignedInElementsVisible();
  await jobsPage.assertAllJobCardsInfo();
});
