import { test } from "../../../_fixtures/fixtures";

test(`TC-AUTH-022: Open "Sign up" page from the "Sign in" page`, async ({
  signInPage,
  signUpPage,
}) => {
  await signInPage.open();
  await signInPage.clickSignUpLink();
  await signUpPage.assertOpened();
  await signUpPage.assertTitleVisible();
  await signUpPage.assertSubtitleVisible();
});
