import { test } from '../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Apply for a job as a guest', async ({ jobsPage }) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Jobs');
  await allure.subSuite('Guest Application');

  await jobsPage.openReactJobs();

  await jobsPage.jobCard.clickApply();
  await jobsPage.applyModal.assertModalOpened();
});
