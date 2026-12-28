import { test } from "../../../_fixtures/fixtures";

test("TC-JDET-NSU-001: Expand job details from the job card", async ({
  jobsPage,
}) => {
  await jobsPage.open();
  const card = jobsPage.firstJobCard;

  await card.clickDetails();
  await card.assertDetailsExpanded();
});
