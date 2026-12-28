import { test, expect } from "../../../_fixtures/fixtures";

test("TC-CAND-RSU-006: Select a technology in the Technologies filter", async ({
  page,
  signedInRecruiter,
  candidatesPage,
}) => {
  const filters = candidatesPage.filters;

  await candidatesPage.open();
  await filters.typeInFilter("technologies", "Type");
  await filters.assertOptionDisplayed("TypeScript");

  await filters.options.filter({ hasText: /^TypeScript$/ }).click();
  await filters.assertChip("TypeScript");
  await expect(page).toHaveURL(/technologies=\d+/);
  await expect(filters.saveButton).toBeVisible();
  await expect(filters.clearButton).toBeVisible();
});
