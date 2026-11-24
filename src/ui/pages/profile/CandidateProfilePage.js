import { BasePage } from '../BasePage';
import { MinimalHeader } from '../../components/header/MinimalHeader';
import { HEADER_ROLE } from '../../components/header/AuthorizedHeader';
import { CandidateProfileForm } from '../../components/profile/CandidateProfileForm';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class CandidateProfilePage extends BasePage {
  #title;
  #intro;
  #activeStep;

  constructor(page, userId = 0) {
    super(page, userId);

    this._url = PAGES.candidateProfile;
    this.header = new MinimalHeader(page, userId, HEADER_ROLE.candidate);
    this.form = new CandidateProfileForm(page, userId);

    this.#title = page.getByRole('heading', { name: 'Profile information', level: 1 });
    this.#intro = page.getByText('Hiring managers filter engineers based on this information');
    this.#activeStep = page.locator('[class*=Stepper_circleName][class*=is-active]');
  }

  async assertContinuedToExpectations() {
    await this.step('Assert job expectations step is opened', async () => {
      await expect(this.page).toHaveURL(PAGES.candidateJobExpectations);
    });
  }

  async assertStayedOpen() {
    await this.step('Assert candidate profile page stays open', async () => {
      await this.page.waitForURL(/\/profile\/candidate\/job-expectations$/, { timeout: 4000 }).catch(() => {});
      await expect(this.page).toHaveURL(this.url());
    });
  }

  async assertRedirectedToSignIn() {
    await this.step('Assert guest is sent to sign in', async () => {
      await expect(this.page).toHaveURL(/\/sign-in\?redirectUrl=%252Fprofile%252Fcandidate$/);
    });
  }

  async assertVisible() {
    await this.step('Assert candidate profile page is visible', async () => {
      await expect(this.#title).toBeVisible();
      await expect(this.#intro).toBeVisible();
      await expect(this.#activeStep).toHaveText('Role');
      await this.form.assertVisible();
    });
  }
}
