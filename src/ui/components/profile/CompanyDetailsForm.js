import { BaseComponent } from '../BaseComponent';
import { expect } from '@playwright/test';
import { fieldError } from '../formField';
import { FormComposite, TextField } from '../composite/FormPart';

export class CompanyDetailsForm extends BaseComponent {
  #roleInput;
  #companyInput;
  #saveButton;
  #roleRequiredError;
  #companyRequiredError;
  #roleEmptyError;
  #companyEmptyError;
  #fields;

  constructor(page, userId) {
    super(page, userId);

    this.#roleInput = page.getByRole('textbox', { name: 'My role' });
    this.#companyInput = page.getByRole('textbox', { name: 'Company', exact: true });
    this.#fields = new FormComposite([
      new TextField(this.#roleInput, 'position'),
      new TextField(this.#companyInput, 'companyName'),
    ]);
    this.#saveButton = page.getByRole('button', { name: /save and continue/i });
    this.#roleRequiredError = fieldError(page, 'position', 'Role is required');
    this.#companyRequiredError = fieldError(page, 'companyName', 'Company is required');
    this.#roleEmptyError = fieldError(page, 'position', "This field can't be empty");
    this.#companyEmptyError = fieldError(page, 'companyName', "This field can't be empty");
  }

  async fill({ role, company, position, companyName } = {}) {
    await this.step('Fill company details', async () => {
      await this.#fields.fill({
        position: position ?? role,
        companyName: companyName ?? company,
      });
    });
  }

  async fillRole(role) {
    await this.step(`Fill role with ${role}`, async () => {
      await this.#roleInput.fill(role);
    });
  }

  async fillCompany(company) {
    await this.step(`Fill company with ${company}`, async () => {
      await this.#companyInput.fill(company);
    });
  }

  async save() {
    await this.step('Save and continue', async () => {
      await this.#saveButton.click();
    });
  }

  async assertValues({ role, company }) {
    await this.step('Assert company details values', async () => {
      await expect(this.#roleInput).toHaveValue(role);
      await expect(this.#companyInput).toHaveValue(company);
    });
  }

  async assertRequired() {
    await this.step('Assert role and company are required', async () => {
      await expect(this.#roleRequiredError).toBeVisible();
      await expect(this.#companyRequiredError).toBeVisible();
    });
  }

  async assertRoleRequired() {
    await this.step('Assert role is required', async () => {
      await expect(this.#roleRequiredError).toBeVisible();
      await expect(this.#companyRequiredError).toBeHidden();
    });
  }

  async assertCompanyRequired() {
    await this.step('Assert company is required', async () => {
      await expect(this.#companyRequiredError).toBeVisible();
      await expect(this.#roleRequiredError).toBeHidden();
    });
  }

  async assertCannotBeEmpty() {
    await this.step('Assert role and company cannot be blank', async () => {
      await expect(this.#roleEmptyError).toBeVisible();
      await expect(this.#companyEmptyError).toBeVisible();
    });
  }

  async assertVisible() {
    await this.step('Assert company details form is visible', async () => {
      await this.#fields.assertVisible();
      await expect(this.#saveButton).toBeVisible();
    });
  }
}
