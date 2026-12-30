import { EMAIL_ALREADY_TAKEN } from "../../../../src/ui/constants/authErrorMessages";
import { UserBuilder } from "../../../../src/common/testData/builders/UserBuilder";
import { test } from "../../../_fixtures/fixtures";

test(`TC-AUTH-009: Sign up with already registered email`, async ({
  signUpPage,
  registeredUser,
}) => {
  const newPassword = new UserBuilder().build().password;

  await signUpPage.open();
  await signUpPage.emailField.fill(registeredUser.email);
  await signUpPage.passwordField.fill(newPassword);
  await signUpPage.repeatPasswordField.fill(newPassword);
  await signUpPage.clickSubmit();
  await signUpPage.emailField.assertErrorText(EMAIL_ALREADY_TAKEN);
  await signUpPage.assertOpened();
});
