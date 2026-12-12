import { BaseComponent } from '../BaseComponent';
import { JOB_ERROR, JOB_REVIEW } from '../../../common/testData/jobPost';
import { expect } from '@playwright/test';
import { FormComposite, TextField } from '../composite/FormPart';

// The Add job manually form inside the Post a job modal.
export class AddJobForm extends BaseComponent {
  #heading;
  #modal;
  #link;
  #contact;
  #submit;
  #fields;

  constructor(page, userId) {
    super(page, userId);

    this.#heading = page.getByRole('heading', { name: 'Reach exclusive engineers', level: 3 });
    this.#modal = page.locator('[class*=modalWrapper]').filter({ has: this.#heading });
    this.#link = this.#modal.getByLabel('Job details');
    this.#contact = this.#modal.getByLabel('Contact information');
    this.#fields = new FormComposite([
      new TextField(this.#link, 'link'),
      new TextField(this.#contact, 'contact'),
    ]);
    this.#submit = this.#modal.getByRole('button', { name: 'Post a job', exact: true });
  }

  async assertVisible() {
    await this.step('Assert manual job form is visible', async () => {
      await expect(this.#heading).toBeVisible();
      await expect(this.#modal.getByText('Leave job details and we will contact you soon.')).toBeVisible();
      await this.#fields.assertVisible();
      await expect(this.#submit).toBeVisible();
    });
  }

  async fill({ link, contact }) {
    await this.step('Fill job details and contact', async () => {
      await this.#fields.fill({ link, contact });
    });
  }

  async submit() {
    await this.step('Submit the job', async () => {
      await this.#submit.click();
    });
  }

  async assertRequired() {
    await this.step('Assert job details and contact are required', async () => {
      await expect(this.#modal.getByText(JOB_ERROR.link, { exact: true })).toBeVisible();
      await expect(this.#modal.getByText(JOB_ERROR.contact, { exact: true })).toBeVisible();
    });
  }

  async assertSentForReview() {
    await this.step('Assert the job was sent for review', async () => {
      await expect(this.page.getByText(JOB_REVIEW, { exact: true })).toBeVisible();
    });
  }
}
