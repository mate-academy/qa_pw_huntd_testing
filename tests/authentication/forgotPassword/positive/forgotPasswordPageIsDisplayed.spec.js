import { test } from "../../../_fixtures/fixtures";

test(`TC-AUTH-032: Forgot password page is displayed`, async ({
  forgotPasswordPage,
}) => {
  await forgotPasswordPage.open();
  await forgotPasswordPage.assertTitleVisible();
  await forgotPasswordPage.assertDescriptionVisible();
  await forgotPasswordPage.assertElementsVisible();
});
