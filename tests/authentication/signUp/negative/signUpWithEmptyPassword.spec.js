import { test } from "../../../_fixtures/fixtures";
import {
  EMPTY_PASSWORD,
  PASSWORDS_DO_NOT_MATCH,
} from "../../../../src/ui/constants/authErrorMessages";
import { UserBuilder } from "../../../../src/common/testData/builders/UserBuilder";

test(`TC-AUTH-004: Sign up with empty "Password" field`, async ({
  signUpPage,
}) => {
  const user = new UserBuilder().build();

  await signUpPage.open();
  await signUpPage.emailField.fill(user.email);
  await signUpPage.repeatPasswordField.fill(user.password);
  await signUpPage.clickSubmit();
  await signUpPage.passwordField.assertErrorText(EMPTY_PASSWORD);
  await signUpPage.repeatPasswordField.assertErrorText(PASSWORDS_DO_NOT_MATCH);
  await signUpPage.emailField.assertNoError();
  await signUpPage.assertOpened();
});
