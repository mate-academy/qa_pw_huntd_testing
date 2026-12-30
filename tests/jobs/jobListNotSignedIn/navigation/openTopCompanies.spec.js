import { test } from "../../../_fixtures/fixtures";

test('TC-JOBS-NSU-005: Open "Top companies" page from the Jobs page', async ({
  jobsPage,
  topCompaniesPage,
}) => {
  await jobsPage.open();
  await jobsPage.clickTopCompanies();
  await topCompaniesPage.assertOpened();
  await topCompaniesPage.assertTitleVisible();
  await topCompaniesPage.assertCompanyRowsVisible();
});
