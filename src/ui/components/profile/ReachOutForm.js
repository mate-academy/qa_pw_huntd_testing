import { BaseComponent } from '../BaseComponent';
import { PAGES } from '../../constants/pageRoutes';
import { isBulkGreetingRequest } from '../../../api/constants/queries/chatQueries';
import { expect } from '@playwright/test';

export const REACH_OUT_HEADING = 'Reach out to matching engineers';

const TEXT = {
  greetingRequired: 'Please write a greeting message',
  addToTemplates: 'Add to templates',
  templateTitle: 'Add template title',
  messagePlaceholder: /Compose your template message/,
};

export function matchingEngineersFound(amount) {
  return `${amount} matching engineers found`;
}

export class ReachOutForm extends BaseComponent {
  #heading;
  #message;
  #template;
  #templateToggle;
  #title;
  #send;

  constructor(page, userId) {
    super(page, userId);

    this.#heading = page.getByRole('heading', { name: REACH_OUT_HEADING });
    this.#message = page.locator('#messageBody');
    this.#template = page.locator('input[name="shouldCreateTemplate"]');
    this.#templateToggle = page.getByText(TEXT.addToTemplates, { exact: true });
    this.#title = page.locator('input[name="messageTitle"]');
    this.#send = page.getByRole('button', { name: 'Send', exact: true });
  }

  async submitEmpty() {
    await this.step('Submit an empty greeting', async () => {
      await this.#send.click();
    });
  }

  /**
   * bulkSendMessage writes to all found engineers.
   * The response is replaced, the request does not go to the site.
   */
  async sendGreeting({ message, title }) {
    return await this.step('Send a greeting to matching engineers', async () => {
      await this.page.route('**/graphql', mockBulkGreeting);

      try {
        await this.#message.fill(message);

        if (title) {
          await this.setAddToTemplates(true);
          await this.#title.fill(title);
        }

        const [request] = await Promise.all([
          this.page.waitForRequest(isBulkGreetingRequest),
          this.#send.click(),
        ]);

        await expect(this.page).toHaveURL(PAGES.chats);

        return request.postDataJSON().variables;
      } finally {
        await this.page.unroute('**/graphql', mockBulkGreeting);
      }
    });
  }

  async setAddToTemplates(checked) {
    await this.step(`${checked ? 'Check' : 'Uncheck'} add to templates`, async () => {
      if ((await this.#template.isChecked()) !== checked) {
        await this.#templateToggle.click();
      }

      await expect(this.#template).toBeChecked({ checked });
    });
  }

  async assertCount(amount) {
    await this.step(`Assert reach out shows ${amount} engineers`, async () => {
      await expect(this.page.getByText(`${matchingEngineersFound(amount)}!`, { exact: true })).toBeVisible();
      await expect(this.page.getByRole('button', {
        name: new RegExp(`reach out to ${amount} engineers manually`, 'i'),
      })).toBeVisible();
    });
  }

  async assertGreetingRequired() {
    await this.step('Assert a greeting is required', async () => {
      await expect(this.page.getByText(TEXT.greetingRequired, { exact: true })).toBeVisible();
      await expect(this.#heading).toBeVisible();
    });
  }

  async assertTemplateClosed() {
    await this.step('Assert the template title is closed', async () => {
      await expect(this.#template).not.toBeChecked();
      await expect(this.#title).toBeHidden();
    });
  }

  async assertTemplateOpen() {
    await this.step('Assert the template title is open', async () => {
      await expect(this.#template).toBeChecked();
      await expect(this.#title).toBeVisible();
      await expect(this.#title).toHaveAttribute('placeholder', TEXT.templateTitle);
    });
  }

  async assertVisible() {
    await this.step('Assert reach out form is visible', async () => {
      await expect(this.#heading).toBeVisible();
      await expect(this.#message).toBeVisible();
      await expect(this.#message).toHaveAttribute('placeholder', TEXT.messagePlaceholder);
      await expect(this.#templateToggle).toBeVisible();
      await expect(this.#send).toBeVisible();
    });
  }
}

async function mockBulkGreeting(route) {
  if (!isBulkGreetingRequest(route.request())) {
    await route.continue();
    return;
  }

  await route.fulfill({
    status: 200,
    contentType: 'application/json',
    body: JSON.stringify({ data: { bulkSendMessage: true } }),
  });
}
