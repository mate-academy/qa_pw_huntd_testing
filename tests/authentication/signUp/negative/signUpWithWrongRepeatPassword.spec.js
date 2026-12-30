import { PASSWORDS_DO_NOT_MATCH } from "../../../../src/ui/constants/authErrorMessages";
import { UserBuilder } from "../../../../src/common/testData/builders/UserBuilder";
import { test } from "../../../_fixtures/fixtures";

test(`TC-AUTH-006: Sign up with wrong "Repeat password" field`, async ({
  signUpPage,
}) => {
  const user = new UserBuilder().build();
  const fakePassword = new UserBuilder().build().password;

  await signUpPage.open();
  await signUpPage.emailField.fill(user.email);
  await signUpPage.passwordField.fill(user.password);
  await signUpPage.repeatPasswordField.fill(fakePassword);
  await signUpPage.clickSubmit();
  await signUpPage.repeatPasswordField.assertErrorText(PASSWORDS_DO_NOT_MATCH);
  await signUpPage.emailField.assertNoError();
  await signUpPage.passwordField.assertNoError();
  await signUpPage.assertOpened();
});
