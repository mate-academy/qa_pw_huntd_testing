import { test } from "../../../_fixtures/fixtures";
import { PAGES_WITH_FOOTER } from "../../../../src/ui/constants/footerLinks";

for (const { path, withTopCompanies } of PAGES_WITH_FOOTER) {
  test(`TC-FOOT-009: Footer is displayed on "${path}"`, async ({
    page,
    homePage,
  }) => {
    await page.goto(path);
    await homePage.footer.assertDisplayed({ withTopCompanies });
  });
}
