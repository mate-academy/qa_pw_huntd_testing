import { BasePage } from '../BasePage';
import { MinimalHeader } from '../../components/header/MinimalHeader';
import { HEADER_ROLE } from '../../components/header/AuthorizedHeader';
import { expect } from '@playwright/test';

export const CANDIDATE_SIGN_IN_FROM = '/profile/candidate';

export const CANDIDATE_STEP_NOTE = 'Hiring managers filter engineers based on this information';

/** Общий каркас шага кандидата: шапка, заголовок, активный шаг и редирект гостя. */
export class CandidateStepPage extends BasePage {
  #title;
  #note;
  #activeStep;

  constructor(page, userId, { url, note }) {
    super(page, userId);

    this._url = url;
    this._signInFrom = CANDIDATE_SIGN_IN_FROM;
    this.header = new MinimalHeader(page, userId, HEADER_ROLE.candidate);

    this.#title = page.getByRole('heading', { name: 'Profile information', level: 1 });
    this.#note = page.getByText(note);
    this.#activeStep = page.locator('[class*=Stepper_circleName][class*=is-active]');
  }

  async expectStep(stepName) {
    await expect(this.#title).toBeVisible();
    await expect(this.#note).toBeVisible();
    await expect(this.#activeStep).toHaveText(stepName);
  }
}
