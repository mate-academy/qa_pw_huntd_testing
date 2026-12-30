import { test } from "../../../_fixtures/fixtures";
import { REMOTE_SALARIES_LINKS } from "../../../../src/ui/constants/footerLinks";

for (const { name, path } of REMOTE_SALARIES_LINKS) {
  test(`TC-FOOT-005: Open "${name} Remote Web3 Salaries" page from the footer`, async ({
    homePage,
  }) => {
    await homePage.open();
    await homePage.footer.clickLink(`${name} Remote Web3 Salaries`);
    await homePage.assertUrlMatches(new RegExp(`${path}$`));
  });
}
