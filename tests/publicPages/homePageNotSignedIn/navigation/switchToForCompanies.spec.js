import { test } from "../../../_fixtures/fixtures";

test('TC-HOME-NSU-003: Switch to "For companies"', async ({
  homePage,
  forCompaniesPage,
}) => {
  await homePage.open();
  await homePage.header.clickForCompanies();
  await forCompaniesPage.assertOpened();
  await forCompaniesPage.assertTitleVisible();
  await forCompaniesPage.header.assertSwitchActive("For companies");
  await forCompaniesPage.assertContentVisible();
});
