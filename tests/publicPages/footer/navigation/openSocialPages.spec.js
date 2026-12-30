import { test } from "../../../_fixtures/fixtures";
import { SOCIAL_LINKS } from "../../../../src/ui/constants/footerLinks";

for (const { name, domain } of SOCIAL_LINKS) {
  test(`TC-FOOT-006: Open "${name}" page from the footer`, async ({
    page,
    homePage,
  }) => {
    await homePage.open();

    const popupPromise = page.waitForEvent("popup");
    await homePage.footer.clickSocialLink(name);
    const popup = await popupPromise;

    await homePage.assertTargetPageUrl(popup, domain);
  });
}
