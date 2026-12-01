import { test } from '../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Open Jobs page from Home page', async ({ homePage, jobsPage }) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Jobs');
  await allure.subSuite('Navigation');

  await homePage.open();
  await homePage.header.clickJobs();

  await jobsPage.assertPageIsOpened();
});
