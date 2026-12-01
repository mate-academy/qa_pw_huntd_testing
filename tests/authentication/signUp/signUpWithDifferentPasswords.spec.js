import { test } from '../../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Sign up with different passwords', async ({ signUpPage, userData }) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Authentication');
  await allure.subSuite('Sign Up');

  await signUpPage.open();

  await signUpPage.signUpForm.signUp(
    userData.email,
    userData.password,
    `${userData.password}Different`,
  );

  await signUpPage.signUpForm.assertPasswordsMismatch();
});
