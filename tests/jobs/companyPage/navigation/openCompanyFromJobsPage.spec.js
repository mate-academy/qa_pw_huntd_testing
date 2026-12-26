import { test } from "../../../_fixtures/fixtures";
import { CompanyPage } from "../../../../src/ui/pages/CompanyPage";

test('TC-COMP-NSU-002: Open company page from the "Top 100 web3 companies" block on the Jobs page', async ({
  page,
  jobsPage,
}) => {
  const companyPage = new CompanyPage(page, "coinbase");

  await jobsPage.open();
  await jobsPage.footer.clickCompany("coinbase");
  await companyPage.assertOpened();
  await companyPage.assertTitleVisible();
});
