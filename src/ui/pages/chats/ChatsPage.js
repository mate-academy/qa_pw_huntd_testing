import { BasePage } from '../BasePage';
import { InternalHeader } from '../../components/header/InternalHeader';
import { HEADER_ROLE } from '../../components/header/AuthorizedHeader';
import { ChatListTab } from '../../components/chats/ChatListTab';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';
import { graphqlBody } from '../../../api/constants/queries/graphqlRequest';
import { MESSAGE_PLACEHOLDER } from '../../../common/testData/chat';

const STATUS = {
  hire: {
    action: 'Hire candidate',
    title: 'Candidate hired',
    body: 'Confirm that this candidate passed the interview and accepted the offer.',
  },
  reject: {
    action: 'Reject candidate',
    title: 'Candidate rejected',
    body: 'Confirm that this candidate was rejected during the hiring process.',
  },
};

export class ChatsPage extends BasePage {
  constructor(page, userId) {
    super(page, userId);

    this._url = PAGES.chats;
    this.header = new InternalHeader(page, userId, HEADER_ROLE.candidate);
    this.all = new ChatListTab(page, userId, 'All');
    this.archive = new ChatListTab(page, userId, 'Archive');
  }

  async #assertNoChats() {
    await this.all.assertVisible();
    await this.archive.assertVisible();
    await this.all.assertEmpty();
  }

  async assertInboxEmpty({ text, link }) {
    await this.step('Assert the inbox is empty', async () => {
      await this.#assertNoChats();
      await expect(this.page.getByText(text, { exact: true })).toBeVisible();

      if (link) {
        await expect(this.page.getByRole('link', { name: link, exact: true })).toBeVisible();
      }
    });
  }

  async hireCandidate() {
    await this.#reportStatus(STATUS.hire);
  }

  async rejectCandidate() {
    await this.#reportStatus(STATUS.reject);
  }

  async openCandidateProfile(name) {
    await this.step(`Open ${name}'s profile`, async () => {
      await this.page.locator('a[href*="source=chats"]').filter({ hasText: name }).click();
      await expect(this.page).toHaveURL(/\/candidate\/.+/);
    });
  }

  async assertMessage(message) {
    await this.step(`Assert message is visible: ${message}`, async () => {
      await expect(this.#messageText(message)).toBeVisible();
    });
  }

  async assertMessageSentNow(message) {
    await this.step('Assert the message shows today and the current time', async () => {
      const now = new Date();
      const times = [clock(now), clock(new Date(now.getTime() - 60_000))];

      await expect(this.page.getByText(day(now), { exact: true })).toBeVisible();
      await expect(this.#messageText(message).getByText(new RegExp(`^(${times.join('|')})$`))).toBeVisible();
    });
  }

  async reply(message) {
    await this.step('Send a message in the open chat', async () => {
      const input = this.#messageInput();

      await input.fill(message);
      await input.locator('xpath=ancestor::form[1]')
        .getByRole('button', { name: 'Send', exact: true })
        .click();
      await expect(this.#messageText(message)).toBeVisible();
    });
  }

  async #reportStatus({ action, title, body }) {
    await this.step(action, async () => {
      const heading = this.page.getByRole('heading', { name: title });

      await this.page.getByText('Status', { exact: true }).click();
      await this.page.getByRole('button', { name: action, exact: true }).click();
      await expect(heading).toBeVisible();
      await expect(this.page.getByText(body, { exact: true })).toBeVisible();
      await Promise.all([
        this.page.waitForResponse((response) => {
          return Boolean(graphqlBody(response.request())?.query?.includes('reportOfferStatus'));
        }),
        this.page.getByRole('button', { name: 'Confirm', exact: true }).click(),
      ]);
      await expect(heading).toBeHidden();
    });
  }

  #messageInput() {
    return this.page.getByPlaceholder(MESSAGE_PLACEHOLDER);
  }

  #messageText(message) {
    return this.page.locator('[class*=messageContent]').filter({ hasText: message });
  }
}

function day(date) {
  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(date);
}

function clock(date) {
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).format(date);
}
