import { CandidateStepPage, CANDIDATE_STEP_NOTE } from './CandidateStepPage';
import { BioForm } from '../../components/profile/BioForm';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class BioPage extends CandidateStepPage {
  constructor(page, userId) {
    super(page, userId, { url: PAGES.candidateBio, note: CANDIDATE_STEP_NOTE });

    this.form = new BioForm(page, userId);
  }

  async assertContinuedToContacts() {
    await this.step('Assert contacts step is opened', async () => {
      await expect(this.page).toHaveURL(PAGES.candidateContacts);
    });
  }

  async assertVisible() {
    await this.step('Assert bio page is visible', async () => {
      await this.expectStep('Bio');
      await this.form.assertVisible();
    });
  }
}
