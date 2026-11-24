import { BasePage } from '../BasePage';
import { MinimalHeader } from '../../components/header/MinimalHeader';
import { HEADER_ROLE } from '../../components/header/AuthorizedHeader';
import { ExperienceForm } from '../../components/profile/ExperienceForm';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class ExperiencePage extends BasePage {
  #title;
  #intro;
  #activeStep;

  constructor(page, userId = 0) {
    super(page, userId);

    this._url = PAGES.candidateExperience;
    this.header = new MinimalHeader(page, userId, HEADER_ROLE.candidate);
    this.form = new ExperienceForm(page, userId);

    this.#title = page.getByRole('heading', { name: 'Profile information', level: 1 });
    this.#intro = page.getByText('Hiring managers filter engineers based on this information');
    this.#activeStep = page.locator('[class*=Stepper_circleName][class*=is-active]');
  }

  async assertContinuedToBio() {
    await this.step('Assert bio step is opened', async () => {
      await expect(this.page).toHaveURL(PAGES.candidateBio);
    });
  }

  async assertRedirectedToSignIn() {
    await this.step('Assert guest is sent to sign in', async () => {
      await expect(this.page).toHaveURL(/\/sign-in\?redirectUrl=%252Fprofile%252Fcandidate$/);
    });
  }

  async assertVisible() {
    await this.step('Assert experience page is visible', async () => {
      await expect(this.#title).toBeVisible();
      await expect(this.#intro).toBeVisible();
      await expect(this.#activeStep).toHaveText('Experience');
      await this.form.assertChoices();
    });
  }
}
