import { BaseComponent } from '../BaseComponent';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class AudienceSwitcher extends BaseComponent {
  #forCompaniesButton;
  #forEngineersButton;

  constructor(page, userId = 0) {
    super(page, userId);

    // Header keeps a second, hidden copy of these buttons for the mobile menu.
    this.#forCompaniesButton = page
      .getByRole('button', { name: 'For companies', exact: true })
      .locator('visible=true');
    this.#forEngineersButton = page
      .getByRole('button', { name: 'For engineers', exact: true })
      .locator('visible=true');
  }

  async clickForCompanies() {
    await this.step('Click For companies', async () => {
      await this.#forCompaniesButton.click();
      await expect(this.page).toHaveURL(PAGES.forCompanies);
    });
  }

  async clickForEngineers() {
    await this.step('Click For engineers', async () => {
      await this.#forEngineersButton.click();
      await expect(this.page).toHaveURL(PAGES.home);
    });
  }
}
