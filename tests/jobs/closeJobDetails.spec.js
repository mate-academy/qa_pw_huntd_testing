import { test } from '../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Close job details', async ({ jobsPage }) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Jobs');
  await allure.subSuite('Job Details');

  await jobsPage.openReactJobs();

  await jobsPage.jobCard.openDetails();
  await jobsPage.jobCard.assertDetailsOpened();

  await jobsPage.jobCard.closeDetails();
  await jobsPage.jobCard.assertDetailsClosed();
});
