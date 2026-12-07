import { BasePage } from '../BasePage';
import { Footer } from '../../components/footer/Footer';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class ChooseProfilePage extends BasePage {
  #title;
  #candidateCard;
  #recruiterCard;

  constructor(page, userId) {
    super(page, userId);

    this._url = PAGES.chooseProfile;
    // На этом шаге сайт не показывает шапку: только карточки роли и футер.
    this.footer = new Footer(page, userId);

    this.#title = page.getByRole('heading', { name: 'I am...', exact: true });
    this.#candidateCard = page.getByRole('link', { name: /hunting for interesting job offers/i });
    this.#recruiterCard = page.getByRole('link', { name: /hiring talent/i });
  }

  async assertVisible() {
    await this.step('Assert choose profile page is visible', async () => {
      await expect(this.#title).toBeVisible();
      await expect(this.#candidateCard).toBeVisible();
      await expect(this.#candidateCard).toHaveAttribute('href', '/profile/candidate');
      await expect(this.#recruiterCard).toBeVisible();
      await expect(this.#recruiterCard).toHaveAttribute('href', '/profile/recruiter');
    });
  }

  async chooseCandidate() {
    await this.step('Choose candidate', async () => {
      await this.#candidateCard.click();
    });
  }

  async chooseRecruiter() {
    await this.step('Choose recruiter', async () => {
      await this.#recruiterCard.click();
    });
  }
}
