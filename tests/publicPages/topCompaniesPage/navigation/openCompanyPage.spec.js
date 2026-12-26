import { test, expect } from "../../../_fixtures/fixtures";

test('TC-TOPC-NSU-002: Open company page from the "Top 100 web3 companies" page', async ({
  page,
  topCompaniesPage,
}) => {
  await topCompaniesPage.open();
  await topCompaniesPage.clickCompany("binance");
  await expect(page).toHaveURL(/\/jobs\/company\/binance/);
  await expect(
    page.getByRole("heading", { name: /Web3 jobs at Binance/i }),
  ).toBeVisible();
});
