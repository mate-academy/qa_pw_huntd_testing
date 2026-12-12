import { BaseComponent } from '../BaseComponent';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class Footer extends BaseComponent {
  #root;
  #logo;

  constructor(page, userId) {
    super(page, userId);

    this.#root = this.page.getByRole('contentinfo');
    this.#logo = this.#root.getByRole('link', { name: 'Huntd' });
  }

  link(name) {
    return this.#root.getByRole('link', { name, exact: true });
  }

  async #open(link, name, url) {
    await this.step(`Click ${name}`, async () => {
      await link.click();
      await expect(this.page).toHaveURL(url);
    });
  }

  async clickLogo() {
    await this.#open(this.#logo, 'footer logo', PAGES.home);
  }


  async clickLink(name) {
    await this.step(`Click ${name}`, async () => {
      await this.link(name).click();
    });
  }

  async assertVisible() {
    await this.step('Assert footer is visible', async () => {
      await expect(this.#logo).toBeVisible();
      await expect(this.#root.getByRole('heading', { name: 'Top 100 web3 companies' })).toBeVisible();
      await expect(this.#root.getByRole('heading', { name: 'Hire Web3 Developer' })).toBeVisible();
      await expect(this.#root.getByRole('heading', { name: 'Remote Web3 jobs' })).toBeVisible();
      await expect(this.#root.getByRole('heading', { name: 'Remote Web3 Salaries' })).toBeVisible();
    });
  }
}
