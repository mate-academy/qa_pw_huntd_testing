import { test, expect } from "../../../_fixtures/fixtures";

test("TC-CAND-RSU-012: Select several roles and remove one", async ({
  signedInRecruiter,
  candidatesPage,
}) => {
  const filters = candidatesPage.filters;

  await candidatesPage.open();
  await filters.selectOption("specializations", "QA");
  await filters.selectOption("specializations", "Backend");
  await filters.assertChip("QA");
  await filters.assertChip("Backend");

  await filters.removeChip("QA");
  await filters.assertNoChip("QA");
  await filters.assertChip("Backend");
  await expect(filters.clearButton).toBeVisible();
});
