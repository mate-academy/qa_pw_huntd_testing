import { test } from "../../../_fixtures/fixtures";
import { SOCIAL_PROVIDERS } from "../../../../src/ui/constants/socialProviders";

const HOME_IDS = {
  Google: "TC-HOME-NSU-007",
  LinkedIn: "TC-HOME-NSU-008",
  GitHub: "TC-HOME-NSU-009",
};

for (const provider of SOCIAL_PROVIDERS) {
  test(`${HOME_IDS[provider.name]}: Sign up with ${provider.name} button redirects to ${provider.name}`, async ({
    homePage,
  }) => {
    await homePage.open();
    await homePage.assertSocialButtonVisible(provider);

    const target = await homePage.openSocialProvider(provider);
    await homePage.assertTargetPageUrl(target, provider.domain);
  });
}
