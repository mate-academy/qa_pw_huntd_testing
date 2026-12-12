import { BasePage } from '../BasePage';
import { CandidateSearchForm } from '../../components/candidates/CandidateSearchForm';
import { ConnectionRequestModal } from '../../components/candidates/ConnectionRequestModal';
import { expect } from '@playwright/test';

// Apostrophe in the text of the site — typographical.
const SIGN_UP_WALL = 'Oops! Seems you haven’t signed up';
const CARD = 'xpath=ancestor::*[@role="button"][1]';

function chatButton(root) {
  return root.getByRole('button', { name: 'Start chat', exact: true });
}

function candidateName(root) {
  return root.getByRole('heading', { level: 2 });
}

/** 
 * The candidate list: /developers, /developers/:slug and /candidates.
 * The guest sees the filter, but cannot change it. The cards and Start chat are on the direction page.
 * The empty /developers opens /candidates for a logged in user.
*/
export class CandidateListPage extends BasePage {
  #startChat;
  #names;
  #signUpWall;

  constructor(page, userId) {
    super(page, userId);

    this.form = new CandidateSearchForm(page, userId);
    this.connection = new ConnectionRequestModal(page, userId);
    this.#startChat = chatButton(page);
    this.#names = candidateName(page);
    this.#signUpWall = page.getByRole('heading', { name: SIGN_UP_WALL, exact: true });
  }

  async assertOpened() {
    await this.step(`Assert ${this._pageName()} page is opened`, async () => {
      await expect(this.page).toHaveURL(this.url(), { timeout: 15_000 });
    });
  }

  async openDirection(slug) {
    await this.open(`${this.url()}/${slug}`);
  }

  async openFirstChat() {
    await this.step('Open a chat with the first candidate', async () => {
      await this.#startChat.first().click();
    });
  }

  async openFirstProfile() {
    return await this.step('Open the first candidate profile', async () => {
      const [profile] = await Promise.all([
        this.page.waitForEvent('popup'),
        this.#card(0).click(),
      ]);

      await profile.waitForLoadState('domcontentloaded');

      return profile;
    });
  }

  async assertStartChatGone(name) {
    await this.step(`Assert ${name} no longer has Start chat`, async () => {
      await expect.poll(async () => {
        const headings = this.#names;
        const count = await headings.count();

        for (let index = 0; index < count; index += 1) {
          const heading = headings.nth(index);
          const text = (await heading.innerText()).trim();

          if (text !== name) {
            continue;
          }

          const card = heading.locator(CARD);

          return chatButton(card).count();
        }

        return 0;
      }).toBe(0);
    });
  }

  async nameOfFirstChat() {
    return await this.nameOfChat(0);
  }

  async nameOfChat(index) {
    return await this.step(`Read candidate ${index + 1} name`, async () => {
      const name = await candidateName(this.#card(index)).innerText();

      return name.trim();
    });
  }

  #card(index) {
    return this.#startChat.nth(index).locator(CARD);
  }

  async assertNoChats() {
    await this.step('Assert there is nobody to message', async () => {
      await expect(this.page.getByRole('paragraph').filter({ hasText: /^\d[\d\s]* anonymous candidates$/ }).first()).toBeVisible();
      await expect(this.#startChat).toHaveCount(0);
    });
  }

  async assertSignUpWall() {
    await this.step('Assert a guest is asked to sign up', async () => {
      await expect(this.#signUpWall.first()).toBeVisible();
    });
  }

  async assertNoSignUpWall() {
    await this.step('Assert the sign up wall is gone', async () => {
      await expect(this.#signUpWall).toHaveCount(0);
    });
  }
}
