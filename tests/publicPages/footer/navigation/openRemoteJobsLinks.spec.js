import { test } from "../../../_fixtures/fixtures";
import { REMOTE_JOBS_LINKS } from "../../../../src/ui/constants/footerLinks";

for (const { name, path } of REMOTE_JOBS_LINKS) {
  test(`TC-FOOT-004: Open "${name} Remote Web3 jobs" page from the footer`, async ({
    homePage,
  }) => {
    await homePage.open();
    await homePage.footer.clickLink(`${name} Remote Web3 jobs`);
    await homePage.assertUrlMatches(new RegExp(`${path}$`));
  });
}
