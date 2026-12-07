import { CandidateStepPage } from './CandidateStepPage';
import { JobExpectationsForm } from '../../components/profile/JobExpectationsForm';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

const FULL_TIME_NOTE = 'Huntd specializes only on Full-time jobs';

export class JobExpectationsPage extends CandidateStepPage {
  constructor(page, userId) {
    super(page, userId, { url: PAGES.candidateJobExpectations, note: FULL_TIME_NOTE });

    this.form = new JobExpectationsForm(page, userId);
  }

  async assertContinuedToExperiencePage() {
    await this.step('Assert experience step is opened', async () => {
      await expect(this.page).toHaveURL(PAGES.candidateExperience);
    });
  }

  async assertVisible() {
    await this.step('Assert job expectations page is visible', async () => {
      await this.expectStep('Expectations');
      await this.form.assertVisible();
    });
  }
}
