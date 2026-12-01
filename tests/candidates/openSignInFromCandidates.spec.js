import { test } from '../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Open Sign In from Candidates page', async ({
  candidatesPage,
  signInPage,
}) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Candidates');
  await allure.subSuite('Navigation');

  await candidatesPage.open();
  await candidatesPage.filters.clickSignIn();

  await signInPage.assertPageIsOpened();
});
