import { AuthorizedHeader } from './AuthorizedHeader';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class InternalHeader extends AuthorizedHeader {
  #navigation;
  #candidatesLink;
  #jobsLink;
  #chatsLink;

  constructor(page, userId, role) {
    super(page, userId, role);

    this.#navigation = this.root.locator('[class*=HeaderNav_nav]');
    this.#candidatesLink = this.#navigation.getByRole('link', { name: 'Candidates', exact: true });
    this.#jobsLink = this.#navigation.getByRole('link', { name: 'Jobs', exact: true });
    this.#chatsLink = this.#navigation.getByRole('link', { name: 'Chats', exact: true });
  }

  async clickCandidatesLink() {
    await this.followLink(this.#candidatesLink, 'Candidates', PAGES.candidates);
  }

  async clickJobsLink() {
    await this.followLink(this.#jobsLink, 'Jobs', PAGES.jobs);
  }

  async clickChatsLink() {
    await this.followLink(this.#chatsLink, 'Chats', PAGES.chats);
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
