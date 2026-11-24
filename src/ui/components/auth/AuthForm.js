import { BaseComponent } from '../BaseComponent';
import { expect } from '@playwright/test';

export class AuthForm extends BaseComponent {
  #emailInput;
  #passwordInput;
  #passwordToggle;
  #googleButton;
  #linkedInButton;
  #gitHubButton;
  #emailRequiredError;
  #passwordRequiredError;

  constructor(page, userId = 0) {
    super(page, userId);

    this.#emailInput = page.getByRole('textbox', { name: 'Email' });
    this.#passwordInput = page.getByRole('textbox', { name: 'Password', exact: true });
    this.#passwordToggle = page.getByRole('checkbox', { name: 'Toggle' }).first();
    this.#googleButton = page.locator('button:has(.icon-google)');
    this.#linkedInButton = page.locator('button:has(.icon-linkedin)');
    this.#gitHubButton = page.locator('button:has(.icon-github)');
    this.#emailRequiredError = this.errorMessage('Email is required');
    this.#passwordRequiredError = this.errorMessage('Password is required');
  }

  errorMessage(text) {
    const escaped = text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    return this.page
      .locator('[class*=FormField_metaBlock]')
      .filter({ hasText: new RegExp(`^${escaped}$`) });
  }

  async fillEmail(email) {
    await this.step(`Fill email with ${email}`, async () => {
      await this.#emailInput.fill(email);
    });
  }

  async fillPassword(password) {
    await this.step('Fill password', async () => {
      await this.#passwordInput.fill(password);
    });
  }

  async togglePasswordVisibility() {
    await this.step('Show password', async () => {
      await this.#passwordToggle.click({ force: true });
      await expect(this.#passwordInput).toHaveAttribute('type', 'text');
    });
  }

  async hidePassword() {
    await this.step('Hide password', async () => {
      await this.#passwordToggle.click({ force: true });
      await expect(this.#passwordInput).toHaveAttribute('type', 'password');
    });
  }

  async assertPasswordHidden() {
    await this.step('Assert password is hidden', async () => {
      await expect(this.#passwordInput).toHaveAttribute('type', 'password');
    });
  }

  async clickGoogle() {
    await this.step('Click Sign in with Google', async () => {
      await this.#googleButton.click();
    });
  }

  async clickLinkedIn() {
    await this.step('Click Sign in with LinkedIn', async () => {
      await this.#linkedInButton.click();
    });
  }

  async clickGitHub() {
    await this.step('Click Sign in with GitHub', async () => {
      await this.#gitHubButton.click();
    });
  }

  async assertEmailInvalid() {
    await this.step('Assert browser rejects the email', async () => {
      await expect(this.#emailInput).toHaveJSProperty('validity.valid', false);
    });
  }

  async assertEmailRequired() {
    await this.step('Assert email is required', async () => {
      await expect(this.#emailRequiredError).toBeVisible();
    });
  }

  async assertPasswordRequired() {
    await this.step('Assert password is required', async () => {
      await expect(this.#passwordRequiredError).toBeVisible();
    });
  }

  async assertEmailRequiredHidden() {
    await this.step('Assert email required error is hidden', async () => {
      await expect(this.#emailRequiredError).toBeHidden();
    });
  }

  async assertPasswordRequiredHidden() {
    await this.step('Assert password required error is hidden', async () => {
      await expect(this.#passwordRequiredError).toBeHidden();
    });
  }

  async assertNoErrors() {
    await this.step('Assert auth errors are hidden', async () => {
      await expect(this.#emailRequiredError).toBeHidden();
      await expect(this.#passwordRequiredError).toBeHidden();
    });
  }

  async assertVisible() {
    await this.step('Assert auth form is visible', async () => {
      await expect(this.#emailInput).toBeVisible();
      await expect(this.#passwordInput).toBeVisible();
      await expect(this.#googleButton).toBeVisible();
      await expect(this.#linkedInButton).toBeVisible();
      await expect(this.#gitHubButton).toBeVisible();
    });
  }
}
