import { LABEL, mark, test } from '../../../_fixtures/index';

test('Forgot password link opens the reset page', mark(LABEL.normalPositive), async ({
  signInPage,
  forgotPasswordPage,
}) => {
  await signInPage.open();
  await signInPage.form.clickForgotPassword();
  await forgotPasswordPage.assertOpened();
  await forgotPasswordPage.assertVisible();
});

test('Sign up link opens the registration page', mark(LABEL.normalPositive), async ({
  signInPage,
  signUpPage,
}) => {
  await signInPage.open();
  await signInPage.form.clickSignUpLink();
  await signUpPage.assertOpened();
  await signUpPage.assertVisible();
});

test('Password visibility can be turned on and off', mark(LABEL.normalPositive), async ({
  signInPage,
  newUser,
}) => {
  await signInPage.open();
  await signInPage.form.fillPassword(newUser.password);
  await signInPage.form.assertPasswordHidden();
  await signInPage.form.togglePasswordVisibility();
  await signInPage.form.hidePassword();
});
