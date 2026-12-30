import { test } from "../../../_fixtures/fixtures";

test(`TC-AUTH-038: Open "Sign in" page from the "Forgot password" page`, async ({
  forgotPasswordPage,
  signInPage,
}) => {
  await forgotPasswordPage.open();
  await forgotPasswordPage.clickSignInLink();
  await signInPage.assertOpened();
  await signInPage.assertTitleVisible();
  await signInPage.assertSubtitleVisible();
});
