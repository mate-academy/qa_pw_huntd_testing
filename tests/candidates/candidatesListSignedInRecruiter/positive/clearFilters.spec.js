import { test } from "../../../_fixtures/fixtures";

test("TC-CAND-RSU-004: Clear filters", async ({
  signedInRecruiter,
  candidatesPage,
}) => {
  await candidatesPage.open();
  await candidatesPage.filters.selectOption("specializations", "QA");
  await candidatesPage.filters.assertChip("QA");

  await candidatesPage.filters.clickClear();
  await candidatesPage.filters.assertPlaceholder("Select roles");
  await candidatesPage.filters.assertFilterActionsHidden();
});
