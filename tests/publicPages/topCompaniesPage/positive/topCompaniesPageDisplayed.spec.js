import { test } from "../../../_fixtures/fixtures";

test('TC-TOPC-NSU-001: "Top 100 web3 companies" page is displayed', async ({
  topCompaniesPage,
}) => {
  await topCompaniesPage.open();
  await topCompaniesPage.assertTitleVisible();
  await topCompaniesPage.assertCompanyRowsVisible();
  await topCompaniesPage.assertCompanyLinks(100);
});
