import { test } from "../../../_fixtures/fixtures";
import { EMPTY_EMAIL } from "../../../../src/ui/constants/authErrorMessages";

test("TC-AUTH-034: Send code with empty Email field", async ({
  forgotPasswordPage,
}) => {
  await forgotPasswordPage.open();
  await forgotPasswordPage.clickSendCode();
  await forgotPasswordPage.emailField.assertErrorText(EMPTY_EMAIL);
});
