import { CandidateStepPage, CANDIDATE_STEP_NOTE } from './CandidateStepPage';
import { CandidateProfileForm } from '../../components/profile/CandidateProfileForm';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class CandidateProfilePage extends CandidateStepPage {
  constructor(page, userId) {
    super(page, userId, { url: PAGES.candidateProfile, note: CANDIDATE_STEP_NOTE });

    this.form = new CandidateProfileForm(page, userId);
  }

  async assertContinuedToExpectations() {
    await this.step('Assert job expectations step is opened', async () => {
      await expect(this.page).toHaveURL(PAGES.candidateJobExpectations);
    });
  }

  async assertStayedOpen() {
    await this.step('Assert candidate profile page stays open', async () => {
      await expect(this.page).toHaveURL(this.url());
    });
  }

  async assertVisible() {
    await this.step('Assert candidate profile page is visible', async () => {
      await this.expectStep('Role');
      await this.form.assertVisible();
    });
  }
}
