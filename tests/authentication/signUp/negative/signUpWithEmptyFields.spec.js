import {
  EMPTY_EMAIL,
  EMPTY_PASSWORD,
  EMPTY_REPEAT_PASSWORD,
} from "../../../../src/ui/constants/authErrorMessages";
import { test } from "../../../_fixtures/fixtures";

test(`TC-AUTH-002: Sign up with empty required fields`, async ({
  signUpPage,
}) => {
  await signUpPage.open();
  await signUpPage.clickSubmit();
  await signUpPage.emailField.assertErrorText(EMPTY_EMAIL);
  await signUpPage.passwordField.assertErrorText(EMPTY_PASSWORD);
  await signUpPage.repeatPasswordField.assertErrorText(EMPTY_REPEAT_PASSWORD);
  await signUpPage.assertOpened();
});
