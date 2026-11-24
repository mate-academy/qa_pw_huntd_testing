import { BasePage } from '../BasePage';
import { MinimalHeader } from '../../components/header/MinimalHeader';
import { HEADER_ROLE } from '../../components/header/AuthorizedHeader';
import { JobExpectationsForm } from '../../components/profile/JobExpectationsForm';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class JobExpectationsPage extends BasePage {
  #title;
  #note;
  #activeStep;

  constructor(page, userId = 0) {
    super(page, userId);

    this._url = PAGES.candidateJobExpectations;
    this.header = new MinimalHeader(page, userId, HEADER_ROLE.candidate);
    this.form = new JobExpectationsForm(page, userId);

    this.#title = page.getByRole('heading', { name: 'Profile information', level: 1 });
    this.#note = page.getByText('Huntd specializes only on Full-time jobs');
    this.#activeStep = page.locator('[class*=Stepper_circleName][class*=is-active]');
  }

  async assertContinuedToExperiencePage() {
    await this.step('Assert experience step is opened', async () => {
      await expect(this.page).toHaveURL(PAGES.candidateExperience);
    });
  }

  async assertRedirectedToSignIn() {
    await this.step('Assert guest is sent to sign in', async () => {
      await expect(this.page).toHaveURL(/\/sign-in\?redirectUrl=%252Fprofile%252Fcandidate$/);
    });
  }

  async assertVisible() {
    await this.step('Assert job expectations page is visible', async () => {
      await expect(this.#title).toBeVisible();
      await expect(this.#note).toBeVisible();
      await expect(this.#activeStep).toHaveText('Expectations');
      await this.form.assertVisible();
    });
  }
}
