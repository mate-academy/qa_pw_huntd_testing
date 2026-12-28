import { test, expect } from "../../../_fixtures/fixtures";

test("TC-CAND-RSU-007: Selected filters are kept after page reload", async ({
  page,
  signedInRecruiter,
  candidatesPage,
}) => {
  const filters = candidatesPage.filters;

  await candidatesPage.open();
  await filters.searchAndSelect("technologies", "Type", "TypeScript");
  await expect(page).toHaveURL(/technologies=\d+/);

  await page.reload({ waitUntil: "domcontentloaded" });
  await expect(page).toHaveURL(/technologies=\d+/);
  await filters.assertChip("TypeScript");
});
