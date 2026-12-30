import { test } from "../../../_fixtures/fixtures";
import { SOCIAL_PROVIDERS } from "../../../../src/ui/constants/socialProviders";

for (const provider of SOCIAL_PROVIDERS) {
  test(`${provider.id}: Sign in with ${provider.name} button redirects to ${provider.name}`, async ({
    signInPage,
  }) => {
    await signInPage.open();
    await signInPage.assertSocialButtonVisible(provider);

    const target = await signInPage.clickSocialButton(provider);
    await signInPage.assertSocialPageOpened(target, provider);
  });
}
