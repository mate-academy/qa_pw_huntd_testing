import { BasePage } from '../BasePage';
import { InternalHeader } from '../../components/header/InternalHeader';
import { HEADER_ROLE } from '../../components/header/AuthorizedHeader';
import { AddJobForm } from '../../components/jobs/AddJobForm';
import { PAGES } from '../../constants/pageRoutes';
import { isCategoryJobsRequest } from '../../../api/constants/queries/jobQueries';
import { expect } from '@playwright/test';

export class JobsPage extends BasePage {
  #postJob;
  #addManually;
  #topCompanies;
  #cards;

  constructor(page, userId) {
    super(page, userId);

    this._url = PAGES.jobs;
    this.header = new InternalHeader(page, userId, HEADER_ROLE.candidate);
    this.form = new AddJobForm(page, userId);

    const heading = page.locator('[class*=Vacancies_heading]');

    this.#postJob = heading.getByRole('button', { name: 'Post a job', exact: true });
    // The site has a typo: manualy.
    this.#addManually = heading.getByRole('button', { name: 'Add job manualy', exact: true });
    this.#topCompanies = page.getByRole('link', { name: 'Top companies', exact: true });
    this.#cards = page.locator('[class*=VacancyCard_position]');
  }

  category(title) {
    return this.page.getByRole('link', { name: title, exact: true });
  }

  async openManualJob() {
    await this.step('Open add job manually', async () => {
      await this.#postJob.hover();
      await this.#addManually.click();
      await this.form.assertVisible();
    });
  }

  async assertPostJobHidden() {
    await this.step('Assert post a job is hidden', async () => {
      await expect(this.#postJob).toHaveCount(0);
      await expect(this.#addManually).toHaveCount(0);
    });
  }

  async openTopCompanies() {
    await this.step('Open top companies', async () => {
      await expect(this.#topCompanies).toBeVisible();
      await this.#topCompanies.click();
      await expect(this.page).toHaveURL(PAGES.topCompanies);
      await expect(this.page.getByRole('heading', { name: 'Top 100 web3 companies', level: 1 })).toBeVisible();
    });
  }

  async showCategory(category) {
    await this.step(`Show ${category.title} jobs`, async () => {
      const jobs = this.#categoryJobs(category.keywords);

      await this.category(category.title).click();
      await expect(this.page).toHaveURL(`${PAGES.jobs}/${category.slug}`);
      await expect(this.page.getByRole('heading', { name: category.heading, level: 1 })).toBeVisible();

      const titles = (await jobs).data.vacancies.rows.map((row) => row.jobTitle);

      await expect(this.#cards.first()).toBeVisible();
      await expect.poll(async () => this.#titles()).toEqual(titles);
    });
  }

  // Clicking on the category sends vacancies twice: the first response resets the transition to /jobs/:slug.
  #categoryJobs(keywords) {
    return new Promise((resolve) => {
      const onResponse = async (incoming) => {
        if (!isCategoryJobsRequest(keywords)(incoming.request())) {
          return;
        }

        try {
          const body = await incoming.json();

          this.page.off('response', onResponse);
          resolve(body);
        } catch {
          // The response body, after which the page went further, is no longer available.
        }
      };

      this.page.on('response', onResponse);
    });
  }

  async #titles() {
    return await this.#cards.evaluateAll((cards) => cards.map((card) => {
      const title = card.querySelectorAll('p')[1];

      return title ? title.textContent.trim() : '';
    }));
  }
}
