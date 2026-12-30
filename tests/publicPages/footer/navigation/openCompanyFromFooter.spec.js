import { test } from "../../../_fixtures/fixtures";
import { CompanyPage } from "../../../../src/ui/pages/CompanyPage";
import { COMPANIES } from "../../../../src/ui/constants/footerLinks";

for (const slug of COMPANIES) {
  test(`TC-FOOT-001: Open "${slug}" company page from the footer`, async ({
    page,
    homePage,
  }) => {
    const companyPage = new CompanyPage(page, slug);

    await homePage.open();
    await homePage.footer.clickCompany(slug);
    await companyPage.assertOpened();
    await companyPage.assertTitleVisible();
  });
}
