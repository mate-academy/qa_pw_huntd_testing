import { BasePage } from '../BasePage';
import { ExternalHeader } from '../../components/header/ExternalHeader';
import { Footer } from '../../components/footer/Footer';
import { SignInForm } from '../../components/auth/SignInForm';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

export class SignInPage extends BasePage {
  #title;
  #subtitle;

  constructor(page, userId = 0) {
    super(page, userId);

    this._url = PAGES.signIn;
    this.header = new ExternalHeader(page, userId);
    this.footer = new Footer(page, userId);
    this.form = new SignInForm(page, userId);

    this.#title = page.getByRole('heading', { name: /welcome back/i });
    this.#subtitle = page.getByText('Sign in to your account');
  }

  async signIn({ email, password }) {
    await this.step('Sign in', async () => {
      await this.form.fillEmail(email);
      await this.form.fillPassword(password);
      await this.form.submit();
    });
  }

  async assertVisible() {
    await this.step('Assert sign in page is visible', async () => {
      await expect(this.#title).toBeVisible();
      await expect(this.#subtitle).toBeVisible();
      await this.form.assertVisible();
    });
  }
}
