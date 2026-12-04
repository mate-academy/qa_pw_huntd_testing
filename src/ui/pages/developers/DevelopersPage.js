import { CandidateListPage } from '../candidates/CandidateListPage';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class DevelopersPage extends CandidateListPage {
  constructor(page, userId) {
    super(page, userId);

    this._url = PAGES.developers;
  }

  async assertDirection({ slug, role, technologies }) {
    await this.step(`Assert ${slug} candidates`, async () => {
      await expect(this.page).toHaveURL(`${PAGES.developers}/${slug}`);
      await this.form.assertSelected({ role, technologies });
    });
  }
}
