import { BasePage } from '../BasePage';
import { MinimalHeader } from '../../components/header/MinimalHeader';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class PerfectCandidatePage extends BasePage {
  #title;
  #intro;
  #next;

  constructor(page, userId) {
    super(page, userId);

    this._url = PAGES.perfectCandidate;
    this.header = new MinimalHeader(page, userId);

    this.#title = page.getByRole('heading', { name: "Let's find your first engineers!", level: 1 });
    this.#intro = page.getByText('Describe your perfect engineer using filters below');
    this.#next = page.getByRole('button', { name: 'Next', exact: true });
  }

  async assertVisible() {
    await this.step('Assert perfect candidate page is visible', async () => {
      await expect(this.#title).toBeVisible();
      await expect(this.#intro).toBeVisible();
      await expect(this.#next).toBeDisabled();
    });
  }
}
