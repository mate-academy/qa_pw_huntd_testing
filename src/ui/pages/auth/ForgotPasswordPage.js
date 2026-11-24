import { BasePage } from '../BasePage';
import { ExternalHeader } from '../../components/header/ExternalHeader';
import { Footer } from '../../components/footer/Footer';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class ForgotPasswordPage extends BasePage {
  #card;
  #title;
  #hint;
  #emailInput;
  #sendCodeButton;
  #signInLink;
  #emailRequiredError;
  #wrongEmailError;
  #sentMessage;

  constructor(page, userId = 0) {
    super(page, userId);

    this._url = PAGES.forgotPassword;
    this.header = new ExternalHeader(page, userId);
    this.footer = new Footer(page, userId);

    this.#card = page.getByRole('heading', { name: 'Forgot password', exact: true }).locator('..');
    this.#title = this.#card.getByRole('heading', { name: 'Forgot password', exact: true });
    this.#hint = this.#card.getByText(/we'll send you a link to reset your password/i);
    this.#emailInput = this.#card.getByRole('textbox', { name: 'Email' });
    this.#sendCodeButton = this.#card.getByRole('button', { name: /send code/i });
    this.#signInLink = this.#card.getByRole('link', { name: /^sign in$/i });
    this.#emailRequiredError = this.#message('Email is required');
    this.#wrongEmailError = this.#message('Wrong email');
    this.#sentMessage = this.#card.getByText(/we sent you a link to reset your password by email/i);
  }

  #message(text) {
    const escaped = text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    return this.#card
      .locator('[class*=FormField_metaBlock]')
      .filter({ hasText: new RegExp(`^${escaped}$`) });
  }

  async fillEmail(email) {
    await this.step(`Fill email with ${email}`, async () => {
      await this.#emailInput.fill(email);
    });
  }

  async sendCode() {
    await this.step('Send reset code', async () => {
      await this.#sendCodeButton.click();
    });
  }

  async clickSignIn() {
    await this.step('Click Sign in', async () => {
      await this.#signInLink.click();
      await expect(this.page).toHaveURL(PAGES.signIn);
    });
  }

  async assertEmailRequired() {
    await this.step('Assert email is required', async () => {
      await expect(this.#emailRequiredError).toBeVisible();
    });
  }

  async assertWrongEmail() {
    await this.step('Assert wrong email', async () => {
      await expect(this.#wrongEmailError).toBeVisible();
    });
  }

  async assertResetLinkSent() {
    await this.step('Assert reset link was sent', async () => {
      await expect(this.#sentMessage).toBeVisible();
      await expect(this.#emailInput).toBeHidden();
      await expect(this.#sendCodeButton).toBeHidden();
    });
  }

  async assertVisible() {
    await this.step('Assert forgot password page is visible', async () => {
      await expect(this.#title).toBeVisible();
      await expect(this.#hint).toBeVisible();
      await expect(this.#emailInput).toBeVisible();
      await expect(this.#sendCodeButton).toBeVisible();
      await expect(this.#signInLink).toBeVisible();
    });
  }
}
