import { LABEL, mark, test } from '../../../_fixtures/index';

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
