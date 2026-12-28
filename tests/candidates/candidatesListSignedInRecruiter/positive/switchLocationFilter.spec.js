import { test, expect } from "../../../_fixtures/fixtures";

test("TC-CAND-RSU-010: Switch location filter between Timezone and Country/city", async ({
  page,
  signedInRecruiter,
  candidatesPage,
}) => {
  const filters = candidatesPage.filters;

  await candidatesPage.open();
  await filters.assertSwitchActive("Timezone");
  await filters.assertTimezoneRangeShown(true);
  await filters.assertMapShown(true);

  await filters.clickSwitcher("Country/city");
  await filters.assertSwitchActive("Country/city");
  await filters.assertPlaceholder("Select city or country");
  await filters.assertTimezoneRangeShown(false);
  await expect(page).toHaveURL(/candidateLocation=city-country/);

  await filters.clickSwitcher("Timezone");
  await filters.assertSwitchActive("Timezone");
  await filters.assertTimezoneRangeShown(true);
  await filters.assertMapShown(true);
});
