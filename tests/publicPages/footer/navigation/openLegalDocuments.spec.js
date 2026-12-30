import { test } from "../../../_fixtures/fixtures";
import { LEGAL_LINKS } from "../../../../src/ui/constants/footerLinks";

for (const { name, path } of LEGAL_LINKS) {
  test(`TC-FOOT-007: Open "${name}" PDF document from the footer`, async ({
    homePage,
  }) => {
    await homePage.open();
    await homePage.footer.assertLinkHref(name, path);
    await homePage.footer.assertLinkOpensInNewTab(name);
    await homePage.footer.assertPdfAvailable(path);
  });
}
