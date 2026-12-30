import { test } from "../../../_fixtures/fixtures";

test(`TC-AUTH-024: Open "Forgot password" page from the "Sign in" page`, async ({
  signInPage,
  forgotPasswordPage,
}) => {
  await signInPage.open();
  await signInPage.clickForgotPasswordLink();
  await forgotPasswordPage.assertOpened();
  await forgotPasswordPage.assertTitleVisible();
  await forgotPasswordPage.assertDescriptionVisible();
});
