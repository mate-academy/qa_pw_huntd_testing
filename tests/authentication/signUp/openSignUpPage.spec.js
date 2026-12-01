import { test } from '../../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Open Sign Up page from Home page', async ({ homePage, signUpPage }) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Authentication');
  await allure.subSuite('Sign Up');

  await homePage.open();
  await homePage.header.clickSignUp();

  await signUpPage.assertPageIsOpened();
});
