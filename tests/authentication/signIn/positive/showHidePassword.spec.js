import { test } from "../../../_fixtures/fixtures";

test(`TC-AUTH-023: Show and hide password with the eye icon`, async ({
  signInPage,
}) => {
  const password = "Test1234";
  await signInPage.open();
  await signInPage.passwordField.fill(password);
  await signInPage.passwordField.assertPasswordHidden();
  await signInPage.passwordField.toggleVisibility();
  await signInPage.passwordField.assertPasswordShown();
  await signInPage.passwordField.toggleVisibility();
  await signInPage.passwordField.assertPasswordHidden();
});
