import { test } from '../_fixtures/fixtures.js';
import * as allure from 'allure-js-commons';

const categories = ['Backend', 'Frontend', 'React'];

for (const category of categories) {
  test(`Filter jobs by ${category} category`, async ({ jobsPage }) => {
    await allure.parentSuite('Huntd');
    await allure.suite('Jobs');
    await allure.subSuite('Categories');

    await jobsPage.open();

    await jobsPage.categories.selectCategory(category);
    await jobsPage.categories.assertCategorySelected(category);
    await jobsPage.jobsList.assertJobsMatchCategory(category);
  });
}
