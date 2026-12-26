import { test } from "../../../_fixtures/fixtures";

test("TC-CAND-RSU-003: Select a role in the Role filter", async ({
  signedInRecruiter,
  candidatesPage,
}) => {
  await candidatesPage.open();
  await candidatesPage.filters.selectOption("specializations", "QA");
  await candidatesPage.filters.assertChip("QA");
  await candidatesPage.filters.assertFilterActionsVisible();
});
