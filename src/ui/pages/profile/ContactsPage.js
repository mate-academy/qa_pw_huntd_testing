import { BasePage } from '../BasePage';
import { MinimalHeader } from '../../components/header/MinimalHeader';
import { HEADER_ROLE } from '../../components/header/AuthorizedHeader';
import { ContactsForm } from '../../components/profile/ContactsForm';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

const OPENED = {
  candidate: /\/profile\/contacts\?preview=candidate$/,
  recruiter: /\/profile\/contacts\?preview=recruiter$/,
};

export class ContactsPage extends BasePage {
  #title;
  #intro;

  constructor(page, userId, preview = 'candidate') {
    super(page, userId);

    const recruiter = preview === 'recruiter';

    this._url = recruiter ? PAGES.recruiterContacts : PAGES.candidateContacts;
    this._urlPattern = OPENED[preview];
    this.header = new MinimalHeader(page, userId, recruiter ? HEADER_ROLE.recruiter : HEADER_ROLE.candidate);
    this.form = new ContactsForm(page, userId);

    this.#title = page.getByRole('heading', { name: 'Contact Information', level: 1 });
    this.#intro = page.getByText('This information can be viewed by a particular hiring manager only when you decide to share it');
  }

  async assertContinuedToFeedback() {
    await this.step('Assert feedback step is opened', async () => {
      await expect(this.page).toHaveURL(/\/profile\/feedback\?preview=candidate$/);
    });
  }

  async assertVisible() {
    await this.step('Assert contacts page is visible', async () => {
      await expect(this.#title).toBeVisible();
      await expect(this.#intro).toBeVisible();
    });
  }
}
