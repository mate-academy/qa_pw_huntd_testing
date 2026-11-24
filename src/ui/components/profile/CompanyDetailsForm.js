import { BaseComponent } from '../BaseComponent';
import { expect } from '@playwright/test';

export class CompanyDetailsForm extends BaseComponent {
  #roleInput;
  #companyInput;
  #saveButton;
  #roleRequiredError;
  #companyRequiredError;
  #roleEmptyError;
  #companyEmptyError;

  constructor(page, userId = 0) {
    super(page, userId);

    this.#roleInput = page.getByRole('textbox', { name: 'My role' });
    this.#companyInput = page.getByRole('textbox', { name: 'Company', exact: true });
    this.#saveButton = page.getByRole('button', { name: /save and continue/i });
    this.#roleRequiredError = this.#fieldError('position', 'Role is required');
    this.#companyRequiredError = this.#fieldError('companyName', 'Company is required');
    this.#roleEmptyError = this.#fieldError('position', "This field can't be empty");
    this.#companyEmptyError = this.#fieldError('companyName', "This field can't be empty");
  }

  #fieldError(inputId, text) {
    const escaped = text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    return this.page
      .locator(`[for="${inputId}"]`)
      .locator('..')
      .locator('[class*=FormField_metaBlock]')
      .filter({ hasText: new RegExp(`^${escaped}$`) });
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
      await expect(this.#roleInput).toBeVisible();
      await expect(this.#companyInput).toBeVisible();
      await expect(this.#saveButton).toBeVisible();
    });
  }
}
