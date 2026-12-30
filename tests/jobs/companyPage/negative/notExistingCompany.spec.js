import { test } from "../../../_fixtures/fixtures";
import { CompanyPage } from "../../../../src/ui/pages/CompanyPage";

test("TC-COMP-NSU-003: Open company page for not existing company", async ({
  page,
}) => {
  const companyPage = new CompanyPage(page, "notexistingcompany123");

  await companyPage.open();
  await companyPage.assertNoJobs();
});
