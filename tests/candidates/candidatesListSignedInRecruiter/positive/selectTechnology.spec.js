import { test } from "../../../_fixtures/fixtures";

test("TC-CAND-RSU-006: Select a technology in the Technologies filter", async ({
  signedInRecruiter,
  candidatesPage,
}) => {
  const filters = candidatesPage.filters;

  await candidatesPage.open();
  await filters.typeInFilter("technologies", "Type");
  await filters.assertOptionDisplayed("TypeScript");

  await filters.clickOption("TypeScript");
  await filters.assertChip("TypeScript");
  await candidatesPage.assertUrlMatches(/technologies=\d+/);
  await filters.assertSaveButtonVisible();
  await filters.assertClearButtonVisible();
});
