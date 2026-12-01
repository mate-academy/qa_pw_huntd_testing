import { test } from '../../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Sign up with invalid email', async ({ signUpPage, userData }) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Authentication');
  await allure.subSuite('Sign Up');

  await signUpPage.open();

  await signUpPage.signUpForm.signUp('invalid-email', userData.password);

  await signUpPage.signUpForm.assertInvalidEmail();
});
