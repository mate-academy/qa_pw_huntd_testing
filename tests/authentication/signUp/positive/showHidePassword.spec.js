import { test } from "../../../_fixtures/fixtures";

test(`TC-AUTH-012: Show and hide password with the eye icon on the Sign up page`, async ({
  signUpPage,
}) => {
  const password = "Test1234";
  await signUpPage.open();
  await signUpPage.passwordField.fill(password);
  await signUpPage.repeatPasswordField.fill(password);

  for (const field of [
    signUpPage.passwordField,
    signUpPage.repeatPasswordField,
  ]) {
    await field.assertPasswordHidden();
    await field.toggleVisibility();
    await field.assertPasswordShown();
    await field.toggleVisibility();
    await field.assertPasswordHidden();
  }
});
