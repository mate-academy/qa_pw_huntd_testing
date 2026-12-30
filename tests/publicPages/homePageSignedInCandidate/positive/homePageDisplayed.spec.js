import { test } from "../../../_fixtures/fixtures";

test("TC-HOME-SU-001: Home page is displayed for signed in user", async ({
  signedInCandidate,
  homePage,
}) => {
  await homePage.open();
  await homePage.assertAppPromoVisible();
  await homePage.assertEmailInputHidden();
  await homePage.assertGetOffersButtonHidden();
  await homePage.assertNoSocialButtons();
  await homePage.assertHowItWorks();
});
