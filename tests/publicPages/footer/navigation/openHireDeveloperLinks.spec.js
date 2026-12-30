import { test } from "../../../_fixtures/fixtures";
import { HIRE_DEVELOPER_LINKS } from "../../../../src/ui/constants/footerLinks";

for (const { name, path } of HIRE_DEVELOPER_LINKS) {
  test(`TC-FOOT-003: Open "Hire ${name} Web3 Developer" page from the footer`, async ({
    homePage,
  }) => {
    await homePage.open();
    await homePage.footer.clickLink(`Hire ${name} Web3 Developer`);
    await homePage.assertUrlMatches(new RegExp(`${path}$`));
  });
}
