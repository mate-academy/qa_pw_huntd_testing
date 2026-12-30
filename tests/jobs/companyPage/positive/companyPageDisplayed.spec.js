import { test } from "../../../_fixtures/fixtures";
import { CompanyPage } from "../../../../src/ui/pages/CompanyPage";

test("TC-COMP-NSU-001: Company page is displayed", async ({ page }) => {
  const companyPage = new CompanyPage(page, "coinbase");

  await companyPage.open();
  await companyPage.assertElementsVisible();
  await companyPage.assertAllJobsBelongTo("Coinbase");
});
