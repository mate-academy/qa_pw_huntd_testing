import { BaseComponent } from '../BaseComponent';
import { expect } from '@playwright/test';
import { ERROR } from '../../../common/testData/candidateContacts';
import { fieldError } from '../formField';
import { FormComposite, TextField } from '../composite/FormPart';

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
  #usualAvatar;
  #activateButton;
  #fields;

  constructor(page, userId) {
    super(page, userId);

    this.#walletInput = page.locator('#ethWalletAddress');
    this.#firstNameInput = page.locator('#firstName');
    this.#lastNameInput = page.locator('#lastName');
    this.#linkedinInput = page.locator('#linkedinUrl');
    this.#fields = new FormComposite([
      new TextField(this.#firstNameInput, 'firstName'),
      new TextField(this.#lastNameInput, 'lastName'),
      new TextField(this.#linkedinInput, 'linkedinUrl'),
    ]);
    this.#avatarInput = page.locator('#avatar');
    this.#saveButton = page.getByRole('button', { name: /save and continue|activate profile/i });
    this.#firstNameRequired = fieldError(page, 'firstName', ERROR.firstName);
    this.#lastNameRequired = fieldError(page, 'lastName', ERROR.lastName);
    this.#linkedinInvalid = fieldError(page, 'linkedinUrl', ERROR.linkedin);
    this.#usualAvatar = page.getByRole('button', { name: 'Usual avatar', exact: true });
    this.#activateButton = page.getByRole('button', { name: /activate profile/i });
  }

  async fill({ firstName, lastName, linkedin, linkedinUrl } = {}) {
    await this.step('Fill contacts', async () => {
      await this.#fields.fill({
        firstName,
        lastName,
        linkedinUrl: linkedinUrl ?? linkedin,
      });
    });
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
      await this.#usualAvatar.click();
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
      await expect(this.#activateButton).toHaveCount(0);
    });
  }

  async assertWithDraft() {
    await this.step('Assert contacts form in draft', async () => {
      await expect(this.page.getByRole('button', { name: 'NFT avatar', exact: true })).toBeVisible();
      await expect(this.#usualAvatar).toBeVisible();
      await expect(this.page.getByRole('button', { name: /choose nft avatar/i })).toBeVisible();
      await expect(this.#firstNameInput).toHaveValue('');
      await expect(this.#lastNameInput).toHaveValue('');
      await expect(this.page.locator('#cv')).toBeAttached();
      await expect(this.page.locator('#behanceUrl')).toBeVisible();
      await expect(this.page.locator('#githubUrl')).toBeVisible();
      await expect(this.#activateButton).toBeVisible();
      await expect(this.page.getByRole('button', { name: 'Preview profile', exact: true })).toBeVisible();
    });
  }
}
