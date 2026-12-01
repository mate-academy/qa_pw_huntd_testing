import { test } from '../../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Return to Sign In from Forgot Password page', async ({
  forgotPasswordPage,
  signInPage,
}) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Authentication');
  await allure.subSuite('Forgot Password');

  await forgotPasswordPage.open();

  await forgotPasswordPage.forgotPasswordForm.clickSignIn();

  await signInPage.assertPageIsOpened();
});
