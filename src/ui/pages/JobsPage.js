import { test, expect } from '@playwright/test';
import { BasePage } from './BasePage.js';
import { JobCategories } from '../components/JobCategories.js';
import { JobsList } from '../components/JobsList.js';
import { ApplyJobModal } from '../components/ApplyJobModal.js';

export class JobsPage extends BasePage {
  constructor(page) {
    super(page);

    this.categories = new JobCategories(page);
    this.jobsList = new JobsList(page);
    this.jobCard = this.jobsList.getFirstCard();
    this.applyModal = new ApplyJobModal(page);

    this.heading = page.getByRole('heading', {
      name: 'Jobs',
      exact: true,
    });
  }

  async open() {
    await super.open('/jobs');
  }

  async assertPageIsOpened() {
    await test.step('Verify Jobs page is opened', async () => {
      await expect(this.page).toHaveURL(/\/jobs\/?$/);
      await expect(this.heading).toBeVisible();
    });
  }

  async openReactJobs() {
    await test.step('Open React jobs category', async () => {
      await this.open();
      await this.categories.selectCategory('React');
      await this.categories.assertCategorySelected('React');
      await this.jobsList.assertJobsAreVisible();
    });
  }
}
