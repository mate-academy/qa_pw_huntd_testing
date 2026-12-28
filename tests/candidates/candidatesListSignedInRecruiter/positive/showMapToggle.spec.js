import { test } from "../../../_fixtures/fixtures";

test("TC-CAND-RSU-011: Hide and show the map with the Show map toggle", async ({
  signedInRecruiter,
  candidatesPage,
}) => {
  const filters = candidatesPage.filters;

  await candidatesPage.open();
  await filters.assertMapShown(true);

  await filters.clickMapToggle();
  await filters.assertMapShown(false);

  await filters.clickMapToggle();
  await filters.assertMapShown(true);
});
