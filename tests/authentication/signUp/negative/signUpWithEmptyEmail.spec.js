import { test } from "../../../_fixtures/fixtures";
import { EMPTY_EMAIL } from "../../../../src/ui/constants/authErrorMessages";
import { UserBuilder } from "../../../../src/common/testData/builders/UserBuilder";

test(`TC-AUTH-003: Sign up with empty "Email" field`, async ({
  signUpPage,
}) => {
  const user = new UserBuilder().build();

  await signUpPage.open();
  await signUpPage.passwordField.fill(user.password);
  await signUpPage.repeatPasswordField.fill(user.password);
  await signUpPage.clickSubmit();
  await signUpPage.emailField.assertErrorText(EMPTY_EMAIL);
  await signUpPage.passwordField.assertNoError();
  await signUpPage.repeatPasswordField.assertNoError();
  await signUpPage.assertOpened();
});
