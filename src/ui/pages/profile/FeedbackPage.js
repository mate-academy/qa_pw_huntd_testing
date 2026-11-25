import { BasePage } from '../BasePage';
import { InternalHeader } from '../../components/header/InternalHeader';
import { HEADER_ROLE } from '../../components/header/AuthorizedHeader';
import { FeedbackForm } from '../../components/profile/FeedbackForm';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

const FEEDBACK_URL = /\/profile\/feedback\?preview=candidate$/;

export class FeedbackPage extends BasePage {
  #title;
  #ratingQuestion;
  #commentQuestion;

  constructor(page, userId = 0) {
    super(page, userId);

    this._url = PAGES.candidateFeedback;
    this.header = new InternalHeader(page, userId, HEADER_ROLE.candidate);
    this.form = new FeedbackForm(page, userId);

    this.#title = page.getByRole('heading', { name: 'Congrats, your Hunter profile is all set!' });
    this.#ratingQuestion = page.getByText('How would you rate your experience of creating a profile on a scale from 1 to 10?');
    this.#commentQuestion = page.getByText('How can we make the profile creation process better?');
  }

  async assertOpened() {
    await this.step('Assert Feedback page is opened', async () => {
      await expect(this.page).toHaveURL(FEEDBACK_URL);
    });
  }

  async assertContinuedToPreview() {
    await this.step('Assert candidate preview is opened', async () => {
      await expect(this.page).toHaveURL(/\/profile-preview\/candidate$/);
      await expect(this.page.getByRole('heading', { name: '404' })).toBeHidden();
      await expect(this.page.getByText('Achievements / Key results')).toBeVisible();
    });
  }

  async assertRedirectedToSignIn() {
    await this.step('Assert guest is sent to sign in', async () => {
      await expect(this.page).toHaveURL(/\/sign-in\?redirectUrl=/);
    });
  }

  async assertVisible() {
    await this.step('Assert feedback page is visible', async () => {
      await expect(this.#title).toBeVisible();
      await expect(this.#ratingQuestion).toBeVisible();
      await expect(this.page.getByText('Awful')).toBeVisible();
      await expect(this.page.getByText('Wonderful')).toBeVisible();
      await expect(this.#commentQuestion).toBeVisible();
      await this.form.assertVisible();
    });
  }
}
