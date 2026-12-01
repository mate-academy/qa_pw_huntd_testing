import { test } from '../../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Sign up with empty fields', async ({ signUpPage }) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Authentication');
  await allure.subSuite('Sign Up');

  await signUpPage.open();

  await signUpPage.signUpForm.clickCreateAccount();

  await signUpPage.signUpForm.assertRequiredFieldsErrors();
});
