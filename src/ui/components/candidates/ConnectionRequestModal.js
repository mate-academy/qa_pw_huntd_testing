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
   * Активный рекрутер может набрать текст.
   * Сообщение не отправляется: запрос создал бы настоящий чат.
   */
  async assertComposer() {
    await this.step('Assert a connection message can be written', async () => {
      const form = this.#composer();
      const message = form.locator('textarea');

      await expect(form.getByRole('heading', { name: 'Send connection request', level: 3 })).toBeVisible();
      await message.fill('Hello');
      await expect(message).toHaveValue('Hello');
      await expect(form.getByRole('button', { name: 'Send message', exact: true })).toBeEnabled();
    });
  }

  async assertMessageRequired() {
    await this.step('Assert a connection message is required', async () => {
      const form = this.#composer();

      await form.getByRole('button', { name: 'Send message', exact: true }).click();
      await expect(form.getByText(MESSAGE_REQUIRED, { exact: true })).toBeVisible();
      await expect(form.getByRole('heading', { name: 'Send connection request', level: 3 })).toBeVisible();
    });
  }

  /** Создаёт чат и кладёт в него текст. Пустое сообщение сайт не отправляет. */
  async send(message) {
    await this.step('Send a connection message', async () => {
      const form = this.#composer();

      await form.locator('textarea').fill(message);
      await form.getByRole('button', { name: 'Send message', exact: true }).click();
      await expect(form).toBeHidden({ timeout: 15_000 });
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

  #composer() {
    return this.page.locator('form').filter({
      has: this.page.getByRole('heading', { name: 'Send connection request', level: 3 }),
    });
  }
}

function pathname(url) {
  return new URL(url).pathname;
}
