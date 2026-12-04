import { BaseComponent } from '../BaseComponent';
import { expect } from '@playwright/test';
import { ERROR } from '../../../common/testData/candidateContacts';

export class ContactsForm extends BaseComponent {
  #walletInput;
  #firstNameInput;
  #lastNameInput;
  #linkedinInput;
  #avatarInput;
  #saveButton;
  #firstNameRequired;
  #lastNameRequired;
  #linkedinInvalid;

  constructor(page, userId) {
    super(page, userId);

    this.#walletInput = page.locator('#ethWalletAddress');
    this.#firstNameInput = page.locator('#firstName');
    this.#lastNameInput = page.locator('#lastName');
    this.#linkedinInput = page.locator('#linkedinUrl');
    this.#avatarInput = page.locator('#avatar');
    this.#saveButton = page.getByRole('button', { name: /save and continue|activate profile/i });
    this.#firstNameRequired = this.#fieldError('firstName', ERROR.firstName);
    this.#lastNameRequired = this.#fieldError('lastName', ERROR.lastName);
    this.#linkedinInvalid = this.#fieldError('linkedinUrl', ERROR.linkedin);
  }

  #field(inputId) {
    return this.page.locator(`[for="${inputId}"]`).locator('..');
  }

  #fieldError(inputId, text) {
    const escaped = text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    return this.#field(inputId)
      .locator('[class*=FormField_metaBlock]')
      .filter({ hasText: new RegExp(`^${escaped}$`) });
  }

  async fillFirstName(name) {
    await this.step(`Fill first name with ${name}`, async () => {
      await this.#firstNameInput.fill(name);
    });
  }

  async fillLastName(name) {
    await this.step(`Fill last name with ${name}`, async () => {
      await this.#lastNameInput.fill(name);
    });
  }

  async fillLinkedin(url) {
    await this.step(`Fill Linkedin with ${url}`, async () => {
      await this.#linkedinInput.fill(url);
    });
  }

  async chooseUsualAvatar() {
    await this.step('Choose usual avatar', async () => {
      await this.page.getByRole('button', { name: 'Usual avatar', exact: true }).click();
      await expect(this.#avatarInput).toBeAttached();
    });
  }

  async uploadPhoto(file) {
    await this.step('Upload a profile photo', async () => {
      await this.#avatarInput.setInputFiles({
        name: 'avatar.png',
        mimeType: 'image/png',
        buffer: file,
      });
    });
  }

  async save() {
    await this.step('Save contacts', async () => {
      await this.#saveButton.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await this.#saveButton.click();
    });
  }

  async assertNames({ firstName, lastName }) {
    await this.step(`Assert name is ${firstName} ${lastName}`, async () => {
      await expect(this.#firstNameInput).toHaveValue(firstName);
      await expect(this.#lastNameInput).toHaveValue(lastName);
    });
  }

  async assertNamesRequired() {
    await this.step('Assert first and last name are required', async () => {
      await expect(this.#firstNameRequired).toBeVisible();
      await expect(this.#lastNameRequired).toBeVisible();
    });
  }

  async assertLastNameRequired() {
    await this.step('Assert last name is required', async () => {
      await expect(this.#lastNameRequired).toBeVisible();
      await expect(this.#firstNameRequired).toBeHidden();
    });
  }

  async assertFirstNameRequired() {
    await this.step('Assert first name is required', async () => {
      await expect(this.#firstNameRequired).toBeVisible();
      await expect(this.#lastNameRequired).toBeHidden();
    });
  }

  async assertLinkedinInvalid() {
    await this.step('Assert Linkedin link is invalid', async () => {
      await expect(this.#linkedinInvalid).toBeVisible();
    });
  }

  async assertWithoutDraft() {
    await this.step('Assert contacts form before draft', async () => {
      await expect(this.page.getByText('Upload your photo', { exact: true })).toBeVisible();
      await expect(this.#walletInput).toBeVisible();
      await expect(this.#walletInput).toHaveAttribute(
        'placeholder',
        'Example: 0xa49885B1c601BB20074d812de59C4Dc5e16848d0',
      );
      await expect(this.#firstNameInput).toBeVisible();
      await expect(this.#firstNameInput).toHaveValue('');
      await expect(this.#lastNameInput).toHaveValue('');
      await expect(this.#linkedinInput).toHaveAttribute('placeholder', 'https://www.linkedin.com/in/name/');
      await expect(this.page.getByRole('button', { name: /save and continue/i })).toBeVisible();
      await expect(this.page.getByRole('button', { name: /activate profile/i })).toHaveCount(0);
    });
  }

  async assertWithDraft() {
    await this.step('Assert contacts form in draft', async () => {
      await expect(this.page.getByRole('button', { name: 'NFT avatar', exact: true })).toBeVisible();
      await expect(this.page.getByRole('button', { name: 'Usual avatar', exact: true })).toBeVisible();
      await expect(this.page.getByRole('button', { name: /choose nft avatar/i })).toBeVisible();
      await expect(this.#firstNameInput).toHaveValue('');
      await expect(this.#lastNameInput).toHaveValue('');
      await expect(this.page.locator('#cv')).toBeAttached();
      await expect(this.page.locator('#behanceUrl')).toBeVisible();
      await expect(this.page.locator('#githubUrl')).toBeVisible();
      await expect(this.page.getByRole('button', { name: /activate profile/i })).toBeVisible();
      await expect(this.page.getByRole('button', { name: 'Preview profile', exact: true })).toBeVisible();
    });
  }
}
