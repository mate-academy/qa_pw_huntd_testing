import { test } from '../../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Password is masked on Sign Up page', async ({ signUpPage, userData }) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Authentication');
  await allure.subSuite('Sign Up');

  await signUpPage.open();

  await signUpPage.signUpForm.fillPassword(userData.password);

  await signUpPage.signUpForm.assertPasswordIsMasked();
});
