import { test } from "../../../_fixtures/fixtures";

test(`TC-AUTH-010: Open "Sign in" page from the "Sign up" page`, async ({
  signUpPage,
  signInPage,
}) => {
  await signUpPage.open();
  await signUpPage.clickSignInLink();
  await signInPage.assertOpened();
  await signInPage.assertTitleVisible();
  await signInPage.assertSubtitleVisible();
});
