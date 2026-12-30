import { test } from "../../../_fixtures/fixtures";

test("TC-JOBS-NSU-002: Open job details from the list", async ({
  jobsPage,
}) => {
  await jobsPage.open();
  const card = jobsPage.firstJobCard;

  await card.clickDetails();
  await card.assertDetailsExpanded();
});
