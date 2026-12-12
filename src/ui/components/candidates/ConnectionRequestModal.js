import { BaseComponent } from '../BaseComponent';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

const MESSAGE_REQUIRED = 'Please write a greeting message';

const OFFER = {
  signUp: {
    title: "Let's create a profile",
    text: 'Create a profile to connect and chat with candidates',
    link: 'Sign up',
    href: PAGES.signUp,
  },
  create: {
    title: 'Create recruiter profile',
    text: 'Recruiter profile is required to send a connection request.',
    link: 'Create recruiter profile',
    href: PAGES.recruiterProfile,
  },
  activate: {
    title: 'Activate recruiter profile',
    text: 'Hiring manager profile activation is required to send a connection request.',
    link: 'Review profile',
    href: PAGES.recruiterPreview,
  },
};

export class ConnectionRequestModal extends BaseComponent {
  #heading;
  #form;
  #message;
  #sendButton;

  constructor(page, userId) {
    super(page, userId);

    this.#heading = page.getByRole('heading', { name: 'Send connection request', level: 3 });
    this.#form = page.locator('form').filter({ has: this.#heading });
    this.#message = this.#form.locator('textarea');
    this.#sendButton = this.#form.getByRole('button', { name: 'Send message', exact: true });
  }

  async assertSignUp() {
    await this.#assertOffer(OFFER.signUp);
  }

  async assertCreateRecruiter() {
    await this.#assertOffer(OFFER.create);
  }

  async assertActivateRecruiter() {
    await this.#assertOffer(OFFER.activate);
  }

  /**
   * An active recruiter can write text.
   * The message is not sent: the request would create a real chat.
   */
  async assertComposer() {
    await this.step('Assert a connection message can be written', async () => {
      await expect(this.#heading).toBeVisible();
      await this.#message.fill('Hello');
      await expect(this.#message).toHaveValue('Hello');
      await expect(this.#sendButton).toBeEnabled();
    });
  }

  async assertMessageRequired() {
    await this.step('Assert a connection message is required', async () => {
      await this.#sendButton.click();
      await expect(this.#form.getByText(MESSAGE_REQUIRED, { exact: true })).toBeVisible();
      await expect(this.#heading).toBeVisible();
    });
  }

  // Create a chat and put the text in it. The site does not send an empty message.
  async send(message) {
    await this.step('Send a connection message', async () => {
      await this.#message.fill(message);
      await this.#sendButton.click();
      await expect(this.#form).toBeHidden({ timeout: 15_000 });
    });
  }

  async #assertOffer({ title, text, link, href }) {
    await this.step(`Assert chat offers ${title}`, async () => {
      const panel = this.page.getByRole('heading', { name: title, level: 3 }).locator('..');

      await expect(panel.getByText(text, { exact: true })).toBeVisible();
      await expect(panel.getByRole('link', { name: link, exact: true })).toHaveAttribute(
        'href',
        new RegExp(`${pathname(href)}$`),
      );
    });
  }
}

function pathname(url) {
  return new URL(url).pathname;
}
