import { LABEL, mark, test } from '../../../_fixtures/index';

test('Sign in link opens the sign in page', mark(LABEL.normalPositive), async ({
  signUpPage,
  signInPage,
}) => {
  await signUpPage.open();
  await signUpPage.form.clickSignInLink();
  await signInPage.assertOpened();
  await signInPage.assertVisible();
});

test('Password visibility can be turned on and off', mark(LABEL.normalPositive), async ({
  signUpPage,
  newUser,
}) => {
  await signUpPage.open();
  await signUpPage.form.fillPassword(newUser.password);
  await signUpPage.form.assertPasswordHidden();
  await signUpPage.form.togglePasswordVisibility();
  await signUpPage.form.hidePassword();
});

test('Repeat password visibility can be turned on and off', mark(LABEL.normalPositive), async ({
  signUpPage,
  newUser,
}) => {
  await signUpPage.open();
  await signUpPage.form.fillRepeatPassword(newUser.password);
  await signUpPage.form.assertRepeatPasswordHidden();
  await signUpPage.form.toggleRepeatPasswordVisibility();
  await signUpPage.form.hideRepeatPassword();
});
