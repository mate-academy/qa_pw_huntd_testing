import { test } from "../../../_fixtures/fixtures";

test("TC-JOBS-NSU-003: Job card contains required information", async ({
  jobsPage,
}) => {
  await jobsPage.open();
  await jobsPage.assertAllJobCardsInfo();
});
