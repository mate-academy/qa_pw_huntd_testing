import { test } from '../../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Repeat password is masked on Sign Up page', async ({
  signUpPage,
  userData,
}) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Authentication');
  await allure.subSuite('Sign Up');

  await signUpPage.open();

  await signUpPage.signUpForm.fillRepeatPassword(userData.password);

  await signUpPage.signUpForm.assertRepeatPasswordIsMasked();
});
