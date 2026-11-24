import { AuthorizedHeader } from './AuthorizedHeader';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class InternalHeader extends AuthorizedHeader {
  #navigation;
  #candidatesLink;
  #jobsLink;
  #chatsLink;

  constructor(page, userId = 0, role) {
    super(page, userId, role);

    this.#navigation = this.root.locator('[class*=HeaderNav_nav]');
    this.#candidatesLink = this.#navigation.getByRole('link', { name: 'Candidates', exact: true });
    this.#jobsLink = this.#navigation.getByRole('link', { name: 'Jobs', exact: true });
    this.#chatsLink = this.#navigation.getByRole('link', { name: 'Chats', exact: true });
  }

  async #follow(link, name, url) {
    await this.step(`Click ${name}`, async () => {
      await link.click();
      await expect(this.page).toHaveURL(url);
    });
  }

  async clickCandidatesLink() {
    await this.#follow(this.#candidatesLink, 'Candidates', PAGES.candidates);
  }

  async clickJobsLink() {
    await this.#follow(this.#jobsLink, 'Jobs', PAGES.jobs);
  }

  async clickChatsLink() {
    await this.#follow(this.#chatsLink, 'Chats', PAGES.chats);
  }

  async assertVisible() {
    await this.step('Assert logged-in header with navigation is visible', async () => {
      await this.assertLogoVisible();
      await this.assertUserVisible();
      await expect(this.#candidatesLink).toBeVisible();
      await expect(this.#jobsLink).toBeVisible();
      await expect(this.#chatsLink).toBeVisible();
    });
  }
}
