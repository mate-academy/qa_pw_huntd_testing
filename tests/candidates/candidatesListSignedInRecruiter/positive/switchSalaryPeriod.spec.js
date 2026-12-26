import { test } from "../../../_fixtures/fixtures";

test("TC-CAND-RSU-005: Switch salary filter between Annual and Monthly", async ({
  signedInRecruiter,
  candidatesPage,
}) => {
  const filters = candidatesPage.filters;

  await candidatesPage.open();
  await filters.assertSwitchActive("Annual");
  await filters.assertSalaryRange("$0 - $120000+");

  await filters.clickSwitcher("Monthly");
  await filters.assertSwitchActive("Monthly");
  await filters.assertSalaryRange("$0 - $10000+");

  await filters.clickSwitcher("Annual");
  await filters.assertSwitchActive("Annual");
  await filters.assertSalaryRange("$0 - $120000+");
});
