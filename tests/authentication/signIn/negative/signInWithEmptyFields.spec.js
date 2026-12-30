import {
  EMPTY_EMAIL,
  EMPTY_PASSWORD,
} from "../../../../src/ui/constants/authErrorMessages";
import { test } from "../../../_fixtures/fixtures";

test(`TC-AUTH-019: Sign in with empty email and empty password`, async ({
  signInPage,
}) => {
  await signInPage.open();
  await signInPage.clickSubmit();
  await signInPage.emailField.assertErrorText(EMPTY_EMAIL);
  await signInPage.passwordField.assertErrorText(EMPTY_PASSWORD);
});
