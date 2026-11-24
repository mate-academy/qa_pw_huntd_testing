import { BaseComponent } from '../../BaseComponent';
import { expect } from '@playwright/test';

export class HeroSection extends BaseComponent {
  #title;
  #description;
  #googleSignInButton;
  #linkedInSignInButton;
  #gitHubSignInButton;
  #emailInput;
  #getOffersButton;

  constructor(page, userId = 0) {
    super(page, userId);

    this.#title = page.getByRole('heading', {
      name: 'Let remote Web3 startups make you an offer',
    });
    this.#description = page.getByText(
      'Create an anonymous profile, set your salary expectations and respond to offers Yes or No. Simple as that.',
    );
    this.#googleSignInButton = page.locator('button:has(.icon-google)');
    this.#linkedInSignInButton = page.locator('button:has(.icon-linkedin)');
    this.#gitHubSignInButton = page.locator('button:has(.icon-github)');
    this.#emailInput = page.getByRole('textbox', { name: 'Email' });
    this.#getOffersButton = page.getByRole('button', { name: 'Get offers' });
  }

  async fillEmail(email) {
    await this.step(`Fill email with ${email}`, async () => {
      await this.#emailInput.fill(email);
    });
  }

  async clickGetOffers() {
    await this.step('Click Get offers', async () => {
      await this.#getOffersButton.click();
    });
  }

  async clickGoogleSignIn() {
    await this.step('Click Sign in with Google', async () => {
      await this.#googleSignInButton.click();
    });
  }

  async clickLinkedInSignIn() {
    await this.step('Click Sign in with LinkedIn', async () => {
      await this.#linkedInSignInButton.click();
    });
  }

  async clickGitHubSignIn() {
    await this.step('Click Sign in with GitHub', async () => {
      await this.#gitHubSignInButton.click();
    });
  }

  async assertVisible() {
    await this.step('Assert hero is visible', async () => {
      await expect(this.#title).toBeVisible();
      await expect(this.#description).toBeVisible();
      await expect(this.#googleSignInButton).toBeVisible();
      await expect(this.#linkedInSignInButton).toBeVisible();
      await expect(this.#gitHubSignInButton).toBeVisible();
      await expect(this.#emailInput).toBeVisible();
      await expect(this.#getOffersButton).toBeVisible();
    });
  }
}
