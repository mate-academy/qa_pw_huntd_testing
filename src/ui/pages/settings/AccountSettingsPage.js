import { BasePage } from '../BasePage';
import { InternalHeader } from '../../components/header/InternalHeader';
import { HEADER_ROLE } from '../../components/header/AuthorizedHeader';
import { PAGES } from '../../constants/pageRoutes';
import { expect } from '@playwright/test';

// Account settings. Social profiles and password change are the same for all logged in roles.
export class AccountSettingsPage extends BasePage {
  #title;
  #intro;
  #linkedin;
  #github;
  #google;
  #connect;
  #passwordTab;
  #passwordTitle;
  #passwordLabel;
  #maskedPassword;
  #passwordButton;

  constructor(page, userId) {
    super(page, userId);

    this._url = PAGES.accountSettings;
    this._signInFrom = '/settings';
    this.header = new InternalHeader(page, userId, HEADER_ROLE.candidate);
    this.#title = page.getByRole('heading', { name: 'Social profiles', exact: true });
    this.#intro = page.getByText('Connect your social profiles to log in faster', { exact: true });
    this.#linkedin = page.getByText(/sign in with linkedin/i);
    this.#github = page.getByText(/sign in with github/i);
    this.#google = page.getByText(/sign in with google/i);
    this.#connect = page.getByRole('button', { name: 'Connect', exact: true });
    this.#passwordTab = page.getByRole('link', { name: 'Change password', exact: true });
    this.#passwordTitle = page.getByRole('heading', { name: 'Change password', exact: true });
    this.#passwordLabel = page.getByText('Password', { exact: true });
    this.#maskedPassword = page.getByText('* * * * * * * *', { exact: true });
    this.#passwordButton = page.getByRole('button', { name: 'Change password', exact: true });
  }

  async assertSocialProfiles() {
    await this.step('Assert social profiles can be connected', async () => {
      await expect(this.#title).toBeVisible();
      await expect(this.#intro).toBeVisible();
      await expect(this.#linkedin).toBeVisible();
      await expect(this.#github).toBeVisible();
      await expect(this.#google).toBeVisible();
      await expect(this.#connect).toHaveCount(3);
    });
  }

  async openChangePassword() {
    await this.step('Open change password', async () => {
      await this.#passwordTab.click();
      await expect(this.page).toHaveURL(PAGES.changePassword);
    });
  }

  async assertChangePassword() {
    await this.step('Assert the password can be changed', async () => {
      await expect(this.#passwordTitle).toBeVisible();
      await expect(this.#passwordLabel).toBeVisible();
      await expect(this.#maskedPassword).toBeVisible();
      await expect(this.#passwordButton).toBeVisible();
    });
  }
}
