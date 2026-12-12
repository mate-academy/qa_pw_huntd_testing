import { BaseComponent } from '../BaseComponent';
import { expect } from '@playwright/test';
import { graphqlBody } from '../../../api/constants/queries/graphqlRequest';
import { MESSAGE_PLACEHOLDER } from '../../../common/testData/chat';

const NO_MESSAGES = 'No messages yet';

/**
 * The chat list tab: All or Archive.
 * The list on the page is one, the tab only switches it.
 */
export class ChatListTab extends BaseComponent {
  #name;
  #tab;
  #chats;

  constructor(page, userId, name) {
    super(page, userId);

    this.#name = name;
    this.#tab = page.locator('[class*=chatSelectorTabs]')
      .getByRole('button', { name, exact: true });
    this.#chats = page.locator('[class*=chatSelectorItem]');
  }

  async open() {
    await this.step(`Show ${this.#name} chats`, async () => {
      await this.#show();
    });
  }

  async assertVisible() {
    await this.step(`Assert ${this.#name} tab is visible`, async () => {
      await expect(this.#tab).toBeVisible();
    });
  }

  async assertEmpty() {
    await this.step(`Assert ${this.#name} has no chats`, async () => {
      await this.#show();
      await expect(this.page.getByText(NO_MESSAGES, { exact: true })).toBeVisible();
      await expect(this.#chats).toHaveCount(0);
    });
  }

  async openConversation(name) {
    await this.step(`Open chat with ${name}`, async () => {
      await this.#show();
      await this.#conversation(name).click();
      await expect(this.page).toHaveURL(/\/chats\/.+/);
      await expect(this.page.getByPlaceholder(MESSAGE_PLACEHOLDER)).toBeVisible();
    });
  }

  async assertConversations(names) {
    await this.step(`Assert ${this.#name} lists ${names.length} chats`, async () => {
      await this.#show();
      await expect(this.#chats).toHaveCount(names.length);

      for (const name of names) {
        await expect(this.#conversation(name).first()).toBeVisible();
      }
    });
  }

  async assertConversation(name) {
    await this.step(`Assert chat with ${name} is on ${this.#name}`, async () => {
      await this.#show();
      await expect(this.#conversation(name)).toBeVisible();
    });
  }

  async assertConversationHidden(name) {
    await this.step(`Assert chat with ${name} is not on ${this.#name}`, async () => {
      await this.#show();
      await expect(this.#conversation(name)).toHaveCount(0);
    });
  }

  async archive(name) {
    await this.step(`Archive chat with ${name}`, async () => {
      await this.#chooseAction(name, 'Archive');
    });
  }

  async unarchive(name) {
    await this.step(`Unarchive chat with ${name}`, async () => {
      await this.#chooseAction(name, 'Unarchive');
    });
  }

  async delete(name) {
    await this.step(`Delete chat with ${name}`, async () => {
      await this.#chooseAction(name, 'Delete');
    });
  }

  /**
   * Re-selecting the tab updates the list.
   * Otherwise, the open chat remains in All after archiving.
   */
  async #show() {
    await this.#tab.click();
  }

  #conversation(name) {
    return this.#chats.filter({ hasText: name });
  }

  async #chooseAction(name, action) {
    const conversation = this.#conversation(name);
    const mutation = {
      Archive: 'archiveProfileConnectionForUser',
      Unarchive: 'unarchiveProfileConnectionForUser',
      Delete: 'deleteProfileConnectionForUser',
    }[action];

    await conversation.locator('[title="Actions"]').click();
    await Promise.all([
      this.page.waitForResponse((response) => {
        return Boolean(graphqlBody(response.request())?.query?.includes(mutation));
      }),
      conversation.getByRole('button', { name: action, exact: true }).click(),
    ]);
  }
}
