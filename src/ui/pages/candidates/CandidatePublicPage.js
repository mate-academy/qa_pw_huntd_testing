import { BasePage } from '../BasePage';
import { expect } from '@playwright/test';

/** Публичная страница кандидата. Если чат уже есть, Send message открывает его в новом окне. */
export class CandidatePublicPage extends BasePage {
  #sendMessage;
  #connectionForm;
  #connectionMessage;
  #connectionSend;

  constructor(page, userId) {
    super(page, userId);

    this.#sendMessage = page.getByRole('button', { name: 'Send message', exact: true });
    this.#connectionForm = page.locator('form').filter({
      has: page.getByRole('heading', { name: 'Send connection request', level: 3 }),
    });
    this.#connectionMessage = this.#connectionForm.locator('textarea');
    this.#connectionSend = this.#connectionForm.getByRole('button', { name: 'Send message', exact: true });
  }

  async open() {
    throw new Error('CandidatePublicPage has no fixed URL. Open it from a profile link.');
  }

  async assertProfile(name) {
    await this.step(`Assert ${name}'s public profile is open`, async () => {
      await expect(this.page).toHaveURL(/\/candidate\/.+/);
      await expect(this.page.getByRole('heading', { name, level: 1 })).toBeVisible();
      await expect(this.#sendMessage).toBeVisible();
    });
  }

  async send(message) {
    await this.step('Send a message from the profile', async () => {
      await this.#sendMessage.click();
      await this.#connectionMessage.fill(message);
      await this.#connectionSend.click();
      await expect(this.#connectionForm).toBeHidden({ timeout: 15_000 });
    });
  }

  async assertMessagingClosed() {
    await this.step('Assert the profile cannot be messaged', async () => {
      await expect(this.page.getByText('Inactive', { exact: true })).toBeVisible();
      await expect(this.#sendMessage).toHaveCount(0);
    });
  }

  async openExistingChat() {
    return await this.step('Open the existing chat', async () => {
      const [chat] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.#sendMessage.click(),
      ]);

      await chat.waitForURL(/\/chats\/.+/);

      return chat;
    });
  }
}
