import { test } from "../../../_fixtures/fixtures";
import { FORGOT_PASSWORD_SENT } from "../../../../src/ui/constants/authErrorMessages";

test("TC-AUTH-033: Send code for registered email", async ({
  forgotPasswordPage,
  registeredUser,
}) => {
  await forgotPasswordPage.open();
  await forgotPasswordPage.emailField.fill(registeredUser.email);
  await forgotPasswordPage.clickSendCode();
  await forgotPasswordPage.assertTitleVisible();
  await forgotPasswordPage.assertMessageVisible(FORGOT_PASSWORD_SENT);
});
