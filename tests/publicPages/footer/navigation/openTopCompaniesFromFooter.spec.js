import { test } from "../../../_fixtures/fixtures";

test(`TC-FOOT-002: Open "Top companies" page from the "View top 100" button`, async ({
  homePage,
  topCompaniesPage,
}) => {
  await homePage.open();
  await homePage.footer.clickViewTop100();
  await topCompaniesPage.assertOpened();
  await topCompaniesPage.assertTitleVisible();
});
