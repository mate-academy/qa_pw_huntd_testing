import { test } from '../../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Open Forgot Password page from Sign In page', async ({
  signInPage,
  forgotPasswordPage,
}) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Authentication');
  await allure.subSuite('Forgot Password');

  await signInPage.open();
  await signInPage.clickForgotPassword();

  await forgotPasswordPage.assertPageIsOpened();
});
