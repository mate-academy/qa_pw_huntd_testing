import { BaseComponent } from '../BaseComponent';
import { expect } from '@playwright/test';
import { ERROR, MONTHS } from '../../../common/testData/workExperience';
import { metaError } from '../formField';
import { FormComposite, TextField } from '../composite/FormPart';

const REQUIRED = [ERROR.role, ERROR.company, ERROR.startMonth, ERROR.startYear];

export class ExperienceForm extends BaseComponent {
  #uploadButton;
  #addButton;
  #roleInput;
  #companyInput;
  #achievementsInput;
  #saveButton;
  #cancelButton;
  #continueButton;
  #menu;
  #monthOptions;
  #workingHere;
  #endDate;
  #endMonth;
  #workplaceText;
  #descriptionField;

  constructor(page, userId) {
    super(page, userId);

    this.#uploadButton = page.getByRole('button', { name: 'Upload from linkedin', exact: true });
    this.#addButton = page.getByRole('button', { name: 'Add manually', exact: true });
    this.#roleInput = page.locator('#title');
    this.#companyInput = page.locator('#companyName');
    this.#achievementsInput = page.locator('#description');
    this.#workplaceText = new FormComposite([
      new TextField(this.#roleInput, 'role'),
      new TextField(this.#companyInput, 'company'),
    ]);
    this.#descriptionField = new TextField(this.#achievementsInput, 'description');
    this.#saveButton = page.locator('form').getByRole('button', { name: 'Save', exact: true });
    this.#cancelButton = page.getByRole('button', { name: 'Cancel', exact: true });
    this.#continueButton = page.getByRole('button', { name: /save and continue/i });
    this.#menu = page.locator('.select__menu');
    this.#monthOptions = this.#menu.locator('.select__option');
    this.#workingHere = page.getByRole('button', { name: /working here/i });
    this.#endDate = page.getByRole('button', { name: 'End date', exact: true });
    this.#endMonth = page.locator('#endMonth');
  }

  #monthInput(inputId) {
    return this.page.locator(`#${inputId}`);
  }

  #monthControl(inputId) {
    return this.#monthInput(inputId).locator('xpath=ancestor::div[contains(@class,"select__control")]');
  }

  #yearInput(name) {
    return this.page.locator(`input[name="${name}"]`);
  }

  #card(role) {
    return this.page.locator('[class*=workPlaceContainer]').filter({ hasText: role });
  }

  #error(text) {
    return metaError(this.page, text);
  }

  async #openMonth(inputId) {
    if (await this.#menu.isVisible()) {
      await this.page.keyboard.press('Escape');
      await expect(this.#menu).toBeHidden();
    }

    const control = this.#monthControl(inputId);
    await control.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    const box = await control.boundingBox();
    await this.page.mouse.click(box.x + 24, box.y + box.height / 2);
    await expect(this.#menu).toBeVisible();
  }

  async addManually() {
    await this.step('Add manually', async () => {
      await this.#addButton.click();
      await expect(this.#roleInput).toBeVisible();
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

  async fillAchievements(text) {
    await this.step('Fill achievements', async () => {
      await this.#achievementsInput.fill(text);
    });
  }

  async searchMonth(inputId, query) {
    await this.step(`Search month for ${query}`, async () => {
      await this.#openMonth(inputId);
      const input = this.#monthInput(inputId);
      await input.fill('');

      if (query) {
        await input.pressSequentially(query);
      }
    });
  }

  async selectMonth(inputId, month) {
    await this.step(`Select ${month}`, async () => {
      await this.#openMonth(inputId);
      await this.#monthOptions.getByText(month, { exact: true }).click();
    });
  }

  async fillYear(name, year) {
    await this.step(`Fill ${name} with ${year}`, async () => {
      const input = this.#yearInput(name);
      await input.click();
      await input.press('Control+A');
      await input.press('Backspace');
      await input.pressSequentially(String(year));
    });
  }

  async chooseWorkingHere() {
    await this.step('Choose I’m working here', async () => {
      await this.#workingHere.click();
    });
  }

  async chooseEndDate() {
    await this.step('Choose end date', async () => {
      await this.#endDate.click();
    });
  }

  async fillWorkplace({
    role,
    company,
    startMonth,
    startYear,
    endMonth,
    endYear,
    description,
    workingHere = true,
  } = {}) {
    await this.step('Fill workplace', async () => {
      await this.#workplaceText.fill({ role, company });

      if (startMonth) {
        await this.selectMonth('startMonth', startMonth);
      }

      if (startYear !== undefined) {
        await this.fillYear('startYear', startYear);
      }

      if (!workingHere) {
        await this.chooseEndDate();

        if (endMonth) {
          await this.selectMonth('endMonth', endMonth);
        }

        if (endYear !== undefined) {
          await this.fillYear('endYear', endYear);
        }
      }

      await this.#descriptionField.fill({ description });
    });
  }

  async save() {
    await this.step('Save workplace', async () => {
      await this.#saveButton.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await this.#saveButton.click();
    });
  }

  async cancel() {
    await this.step('Cancel the form', async () => {
      await this.#cancelButton.click();
    });
  }

  async deleteForm() {
    await this.step('Delete the form', async () => {
      await this.page.locator('form [class*=closeButton]').click();
    });
  }

  async deleteWorkplace(role) {
    await this.step(`Delete ${role}`, async () => {
      await this.#card(role).locator('button:has(.icon-trash)').click();
    });
  }

  async continue() {
    await this.step('Save and continue', async () => {
      await this.#continueButton.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await this.#continueButton.click();
    });
  }

  async assertChoices() {
    await this.step('Assert upload and add manually are visible', async () => {
      await expect(this.page.getByText('Job experience', { exact: true })).toBeVisible();
      await expect(this.#uploadButton).toBeVisible();
      await expect(this.#addButton).toBeVisible();
      await expect(this.#roleInput).toHaveCount(0);
      await expect(this.#continueButton).toBeHidden();
    });
  }

  async assertManualVisible() {
    await this.step('Assert the manual form is visible', async () => {
      await expect(this.#roleInput).toBeVisible();
      await expect(this.#roleInput).toHaveValue('');
      await expect(this.#roleInput).toHaveAttribute('placeholder', 'Example: Senior Full-stack Engineer');
      await expect(this.#companyInput).toHaveValue('');
      await expect(this.#companyInput).toHaveAttribute('placeholder', 'Company name');
      await expect(this.#monthControl('startMonth').locator('.select__placeholder')).toHaveText('Month');
      await expect(this.#yearInput('startYear')).toHaveAttribute('placeholder', 'Year');
      await expect(this.#workingHere).toHaveClass(/is-active/);
      await expect(this.#endMonth).toHaveCount(0);
      await expect(this.#achievementsInput).toHaveAttribute(
        'placeholder',
        "Describe what you've built and the achievements you had at this workplace.",
      );
      await expect(this.#saveButton).toBeVisible();
      await expect(this.#cancelButton).toBeVisible();
      await expect(this.page.locator('form .icon-trash')).toBeVisible();
    });
  }

  async assertMonthOptions(names) {
    await this.step(`Assert months are ${names.join(', ') || 'empty'}`, async () => {
      await expect(this.#monthOptions).toHaveText(names);
    });
  }

  async assertMonths() {
    await this.step('Assert every month is listed', async () => {
      await expect(this.#monthOptions).toHaveText(MONTHS);
    });
  }

  async assertMonth(inputId, month) {
    await this.step(`Assert ${inputId} is ${month}`, async () => {
      await expect(this.#monthControl(inputId).locator('.select__single-value')).toHaveText(month);
    });
  }

  async assertYear(name, year) {
    await this.step(`Assert ${name} is ${year}`, async () => {
      await expect(this.#yearInput(name)).toHaveValue(String(year));
    });
  }

  async assertRole(role) {
    await this.step(`Assert role is ${role}`, async () => {
      await expect(this.#roleInput).toHaveValue(role);
    });
  }

  async assertWorkingHere() {
    await this.step('Assert end date is hidden', async () => {
      await expect(this.#workingHere).toHaveClass(/is-active/);
      await expect(this.#endMonth).toHaveCount(0);
      await expect(this.page.locator('#endYear')).toHaveCount(0);
    });
  }

  async assertEndDateOpen() {
    await this.step('Assert end date can be entered', async () => {
      await expect(this.#endDate).toHaveClass(/is-active/);
      await expect(this.#endMonth).toBeVisible();
      await expect(this.#yearInput('endYear')).toBeVisible();
      await expect(this.#monthControl('endMonth').locator('.select__placeholder')).toHaveText('Month');
      await expect(this.#yearInput('endYear')).toHaveAttribute('placeholder', 'Year');
    });
  }

  async assertError(message) {
    await this.step(`Assert error ${message}`, async () => {
      await expect(this.#error(message)).toBeVisible();
    });
  }

  async assertErrors(messages) {
    await this.step(`Assert errors ${messages.join(', ')}`, async () => {
      for (const message of REQUIRED) {
        if (messages.includes(message)) {
          await expect(this.#error(message)).toBeVisible();
        } else {
          await expect(this.#error(message)).toHaveCount(0);
        }
      }
    });
  }

  async assertStaysOnForm() {
    await this.step('Assert the manual form stays open', async () => {
      await expect(this.#roleInput).toBeVisible();
      await expect(this.#continueButton).toBeHidden();
    });
  }

  async assertWorkplace({ role, company, period, description }) {
    await this.step(`Assert workplace ${role} is saved`, async () => {
      const card = this.#card(role);
      await expect(card).toBeVisible();
      await expect(card).toContainText(company);
      await expect(card).toContainText(period);

      if (description) {
        await expect(card).toContainText(description);
      }

      await expect(this.#continueButton).toBeVisible();
    });
  }

  async assertWorkplaceGone(role) {
    await this.step(`Assert ${role} is deleted`, async () => {
      await expect(this.#card(role)).toHaveCount(0);
    });
  }
}
