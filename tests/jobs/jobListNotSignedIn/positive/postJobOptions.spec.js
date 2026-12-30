import { test } from "../../../_fixtures/fixtures";

test('TC-JOBS-NSU-004: "Post a job" options are displayed', async ({
  jobsPage,
}) => {
  await jobsPage.open();
  await jobsPage.clickPostJob();
  await jobsPage.assertPostJobOptionsVisible();
});
