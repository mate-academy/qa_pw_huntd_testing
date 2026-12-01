import { test } from '../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Open Sign Up from Candidates page', async ({
  candidatesPage,
  signUpPage,
}) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Candidates');
  await allure.subSuite('Navigation');

  await candidatesPage.open();
  await candidatesPage.filters.clickSignUp();

  await signUpPage.assertPageIsOpened();
});
