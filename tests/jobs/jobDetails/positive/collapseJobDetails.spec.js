import { test } from "../../../_fixtures/fixtures";

test("TC-JDET-NSU-002: Collapse job details", async ({ jobsPage }) => {
  await jobsPage.open();
  const card = jobsPage.firstJobCard;

  await card.clickDetails();
  await card.assertDetailsExpanded();

  await card.clickDetails();
  await card.assertDetailsCollapsed();
});
