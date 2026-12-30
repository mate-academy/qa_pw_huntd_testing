import { test } from "../../../_fixtures/fixtures";

test("TC-JDET-NSU-003: Job details match the job card", async ({
  jobsPage,
}) => {
  await jobsPage.open();
  const card = jobsPage.firstJobCard;

  await card.clickDetails();
  await card.assertDetailsMatchCard();
});
