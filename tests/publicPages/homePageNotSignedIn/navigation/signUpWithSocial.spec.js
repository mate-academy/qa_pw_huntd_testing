import { test, expect } from "../../../_fixtures/fixtures";
import { SOCIAL_SIGN_UP } from "../../../../src/ui/constants/footerLinks";

for (const { id, provider, name, domain } of SOCIAL_SIGN_UP) {
  test(`${id}: Sign up with ${name} button redirects to ${name}`, async ({
    page,
    homePage,
  }) => {
    await homePage.open();
    await expect(homePage.socialButton(provider)).toBeVisible();

    const popupPromise = page.waitForEvent("popup");
    await homePage.clickSocialButton(provider);
    const popup = await popupPromise;

    await expect(popup).toHaveURL(domain);
  });
}
