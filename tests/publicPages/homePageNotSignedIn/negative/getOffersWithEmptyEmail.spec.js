import { test } from "../../../_fixtures/fixtures";

test('TC-HOME-NSU-004: Get offers with empty "Email" field', async ({
  homePage,
  signUpPage,
}) => {
  await homePage.open();
  await homePage.clickGetOffers();

  await signUpPage.assertOpened();
  await signUpPage.assertQueryParams({ redirect: "/profile/candidate" });
  await signUpPage.assertTitleVisible();
  await signUpPage.assertSubtitleVisible();
  await signUpPage.emailField.assertValue("");
});
