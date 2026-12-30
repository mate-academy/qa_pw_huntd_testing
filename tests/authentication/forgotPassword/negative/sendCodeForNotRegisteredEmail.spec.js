import { test } from "../../../_fixtures/fixtures";
import { FORGOT_PASSWORD_UNKNOWN_EMAIL } from "../../../../src/ui/constants/authErrorMessages";
import { UserBuilder } from "../../../../src/common/testData/builders/UserBuilder";

test("TC-AUTH-037: Send code for not registered email", async ({
  forgotPasswordPage,
}) => {
  const user = new UserBuilder().build();

  await forgotPasswordPage.open();
  await forgotPasswordPage.emailField.fill(user.email);
  await forgotPasswordPage.clickSendCode();
  await forgotPasswordPage.assertMessageVisible(FORGOT_PASSWORD_UNKNOWN_EMAIL);
});
