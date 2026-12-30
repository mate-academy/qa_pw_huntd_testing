import { test } from "../../../_fixtures/fixtures";
import { EMPTY_REPEAT_PASSWORD } from "../../../../src/ui/constants/authErrorMessages";
import { UserBuilder } from "../../../../src/common/testData/builders/UserBuilder";

test(`TC-AUTH-005: Sign up with empty "Repeat password" field`, async ({
  signUpPage,
}) => {
  const user = new UserBuilder().build();

  await signUpPage.open();
  await signUpPage.emailField.fill(user.email);
  await signUpPage.passwordField.fill(user.password);
  await signUpPage.clickSubmit();
  await signUpPage.repeatPasswordField.assertErrorText(EMPTY_REPEAT_PASSWORD);
  await signUpPage.emailField.assertNoError();
  await signUpPage.passwordField.assertNoError();
  await signUpPage.assertOpened();
});
