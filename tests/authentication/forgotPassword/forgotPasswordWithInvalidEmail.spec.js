import { test } from '../../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Forgot password with invalid email', async ({ forgotPasswordPage }) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Authentication');
  await allure.subSuite('Forgot Password');

  await forgotPasswordPage.open();

  await forgotPasswordPage.forgotPasswordForm.sendCode('invalid-email');

  await forgotPasswordPage.forgotPasswordForm.assertInvalidEmail();
});
