import { test } from '../../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Password is masked on Sign In page', async ({ signInPage, userData }) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Authentication');
  await allure.subSuite('Sign In');

  await signInPage.open();

  await signInPage.authForm.fillPassword(userData.password);

  await signInPage.authForm.assertPasswordIsMasked();
});
