import { BasePage } from '../BasePage';
import { MinimalHeader } from '../../components/header/MinimalHeader';
import { HEADER_ROLE } from '../../components/header/AuthorizedHeader';
import { BioForm } from '../../components/profile/BioForm';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class BioPage extends BasePage {
  #title;
  #intro;
  #activeStep;

  constructor(page, userId = 0) {
    super(page, userId);

    this._url = PAGES.candidateBio;
    this.header = new MinimalHeader(page, userId, HEADER_ROLE.candidate);
    this.form = new BioForm(page, userId);

    this.#title = page.getByRole('heading', { name: 'Profile information', level: 1 });
    this.#intro = page.getByText('Hiring managers filter engineers based on this information');
    this.#activeStep = page.locator('[class*=Stepper_circleName][class*=is-active]');
  }

  async assertContinuedToContacts() {
    await this.step('Assert contacts step is opened', async () => {
      await expect(this.page).toHaveURL(PAGES.candidateContacts);
    });
  }

  async assertRedirectedToSignIn() {
    await this.step('Assert guest is sent to sign in', async () => {
      await expect(this.page).toHaveURL(/\/sign-in\?redirectUrl=%252Fprofile%252Fcandidate$/);
    });
  }

  async assertVisible() {
    await this.step('Assert bio page is visible', async () => {
      await expect(this.#title).toBeVisible();
      await expect(this.#intro).toBeVisible();
      await expect(this.#activeStep).toHaveText('Bio');
      await expect(this.page.getByText('Those who fill in good achievements are contacted 5x more often')).toBeVisible();
      await expect(this.page.getByRole('link', { name: 'Frontend Engineer' })).toBeVisible();
      await expect(this.page.getByRole('link', { name: 'Mobile Engineer' })).toBeVisible();
      await expect(this.page.getByRole('link', { name: 'Backend Engineer' })).toBeVisible();
      await this.form.assertVisible();
    });
  }
}
