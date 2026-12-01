import { test } from '../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Candidates count is visible', async ({ candidatesPage }) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Candidates');
  await allure.subSuite('Guest Access');

  await candidatesPage.open();
  await candidatesPage.assertCandidatesCountVisible();
});
