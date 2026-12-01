import { test } from '../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Open Candidates page from Home page', async ({
  homePage,
  candidatesPage,
}) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Candidates');
  await allure.subSuite('Navigation');

  await homePage.open();
  await homePage.header.clickCandidates();

  await candidatesPage.assertPageIsOpened();
});
