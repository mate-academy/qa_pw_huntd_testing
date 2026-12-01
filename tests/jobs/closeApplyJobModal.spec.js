import { test } from '../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Close apply job modal', async ({ jobsPage }) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Jobs');
  await allure.subSuite('Guest Application');

  await jobsPage.openReactJobs();

  await jobsPage.jobCard.clickApply();
  await jobsPage.applyModal.assertModalOpened();

  await jobsPage.applyModal.close();
  await jobsPage.applyModal.assertModalClosed();
});
