import { test } from "../../../_fixtures/fixtures";

test('TC-TOPC-NSU-002: Open company page from the "Top 100 web3 companies" page', async ({
  topCompaniesPage,
}) => {
  await topCompaniesPage.open();
  await topCompaniesPage.clickCompany("binance");
  await topCompaniesPage.assertCompanyUrl("binance");
  await topCompaniesPage.assertCompanyHeading("Binance");
});
