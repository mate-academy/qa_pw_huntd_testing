import { CandidateStepPage, CANDIDATE_STEP_NOTE } from './CandidateStepPage';
import { ExperienceForm } from '../../components/profile/ExperienceForm';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class ExperiencePage extends CandidateStepPage {
  constructor(page, userId) {
    super(page, userId, { url: PAGES.candidateExperience, note: CANDIDATE_STEP_NOTE });

    this.form = new ExperienceForm(page, userId);
  }

  async assertContinuedToBio() {
    await this.step('Assert bio step is opened', async () => {
      await expect(this.page).toHaveURL(PAGES.candidateBio);
    });
  }

  async assertVisible() {
    await this.step('Assert experience page is visible', async () => {
      await this.expectStep('Experience');
      await this.form.assertChoices();
    });
  }
}
