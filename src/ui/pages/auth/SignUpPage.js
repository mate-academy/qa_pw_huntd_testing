import { BasePage } from '../BasePage';
import { ExternalHeader } from '../../components/header/ExternalHeader';
import { Footer } from '../../components/footer/Footer';
import { SignUpForm } from '../../components/auth/SignUpForm';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class SignUpPage extends BasePage {
  #title;
  #subtitle;

  constructor(page, userId = 0) {
    super(page, userId);

    this._url = PAGES.signUp;
    this.header = new ExternalHeader(page, userId);
    this.footer = new Footer(page, userId);
    this.form = new SignUpForm(page, userId);

    this.#title = page.getByRole('heading', { name: /welcome aboard/i });
    this.#subtitle = page.getByText('Create an account');
  }

  async signUp({ email, password, repeatPassword }) {
    await this.step('Sign up', async () => {
      await this.form.fillEmail(email);
      await this.form.fillPassword(password);
      await this.form.fillRepeatPassword(repeatPassword);
      await this.form.submit();
    });
  }

  async assertPasswordRejected(message) {
    await this.step(`Assert password is rejected: ${message}`, async () => {
      const error = this.form.errorMessage(message);

      await expect.poll(async () => {
        if (this.page.url().includes('/choose-profile')) {
          return 'accepted';
        }

        if (await error.isVisible()) {
          return 'rejected';
        }

        return 'pending';
      }).not.toBe('pending');

      expect(this.page.url()).toBe(this.url());
      await expect(error).toBeVisible();
    });
  }

  async assertVisible() {
    await this.step('Assert sign up page is visible', async () => {
      await expect(this.#title).toBeVisible();
      await expect(this.#subtitle).toBeVisible();
      await this.form.assertVisible();
    });
  }
}
