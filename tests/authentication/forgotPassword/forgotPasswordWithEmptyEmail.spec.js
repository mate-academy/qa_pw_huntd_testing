import { test } from '../../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Forgot password with empty email', async ({ forgotPasswordPage }) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Authentication');
  await allure.subSuite('Forgot Password');

  await forgotPasswordPage.open();

  await forgotPasswordPage.forgotPasswordForm.clickSendCode();

  await forgotPasswordPage.forgotPasswordForm.assertEmailRequiredError();
});
