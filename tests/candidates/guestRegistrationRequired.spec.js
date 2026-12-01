import { test } from '../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

test('Registration is required for guest candidates access', async ({
  candidatesPage,
}) => {
  await allure.parentSuite('Huntd');
  await allure.suite('Candidates');
  await allure.subSuite('Guest Access');

  await candidatesPage.open();
  await candidatesPage.filters.assertRegistrationRequired();
});
