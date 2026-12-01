import { test } from '../../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Open Sign In page from Home page', async ({ homePage, signInPage }) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Authentication');
  await allure.subSuite('Sign In');

  await homePage.open();
  await homePage.header.clickSignIn();

  await signInPage.assertPageIsOpened();
});
