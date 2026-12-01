import { test } from '../../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Sign in with wrong credentials', async ({ signInPage, userData }) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Authentication');
  await allure.subSuite('Sign In');

  await signInPage.open();

  await signInPage.authForm.signIn(userData.email, userData.password);

  await signInPage.authForm.assertWrongCredentialsError();
});
