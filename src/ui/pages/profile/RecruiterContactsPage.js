import { ContactsPage } from './ContactsPage';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class RecruiterContactsPage extends ContactsPage {
  constructor(page, userId) {
    super(page, userId, 'recruiter');
  }

  async assertContinuedToPerfectCandidate() {
    await this.step('Assert perfect candidate step is opened', async () => {
      await expect(this.page).toHaveURL(PAGES.perfectCandidate);
    });
  }
}
