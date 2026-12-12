import { BaseComponent } from '../BaseComponent';
import { SelectField } from './SelectField';
import { SalaryPeriod } from './SalaryPeriod';
import { expect } from '@playwright/test';
import { field, fieldError } from '../formField';

const SALARY_REQUIRED = 'Salary is required';
const EXPERIENCE_REQUIRED = 'Job experience is required';
const ENGLISH_REQUIRED = 'English level is required';
const LOCATION_REQUIRED = 'Location is required';

const EMPLOYMENT = {
  remote: '2',
  office: '1',
};

export class JobExpectationsForm extends BaseComponent {
  #salaryInput;
  #experience;
  #english;
  #period;
  #suggestions;
  #saveButton;
  #salaryRequired;
  #experienceRequired;
  #englishRequired;
  #locationRequired;
  #employmentError;
  #profileTitle;
  #officesInput;

  constructor(page, userId) {
    super(page, userId);

    this.#salaryInput = page.locator('#salary');
    this.#experience = new SelectField(page, userId, 'job-experience');
    this.#english = new SelectField(page, userId, 'english-level');
    this.#period = new SalaryPeriod(page, userId);
    this.#suggestions = page.locator('.pac-item');
    this.#saveButton = page.getByRole('button', { name: /save and continue/i });
    this.#salaryRequired = this.#fieldError('salary', SALARY_REQUIRED);
    this.#experienceRequired = this.#fieldError('job-experience', EXPERIENCE_REQUIRED);
    this.#englishRequired = this.#fieldError('english-level', ENGLISH_REQUIRED);
    this.#locationRequired = this.#fieldError('location', LOCATION_REQUIRED);
    this.#employmentError = page
      .locator('[class*=FormField_label]', { hasText: 'Employment options' })
      .locator('..')
      .locator('[class*=FormField_metaBlock]');
    this.#profileTitle = page.getByRole('heading', { name: 'Profile information', level: 1 });
    this.#officesInput = page.locator('#cities-data');
  }

  #field(inputId) {
    return field(this.page, inputId);
  }

  #fieldError(inputId, text) {
    return fieldError(this.page, inputId, text);
  }

  #salaryMeta() {
    return this.#field('salary').locator('[class*=FormField_metaBlock]');
  }

  #employment(value) {
    return this.page.locator(`input[name="employmentLocations"][value="${value}"]`);
  }

  #select(inputId) {
    return inputId === 'english-level' ? this.#english : this.#experience;
  }

  async #openSelect(inputId) {
    await this.#select(inputId).openByControl();
  }

  async #typeIntoSelect(inputId, query) {
    await this.#openSelect(inputId);
    await this.#select(inputId).type(query);
  }

  async #focusPlace(inputId) {
    const control = this.#field(inputId).locator('.select__control');
    await control.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    const box = await control.boundingBox();
    await this.page.mouse.click(box.x + 40, box.y + box.height / 2);
  }

  async #typePlace(inputId, query) {
    await this.#focusPlace(inputId);
    await this.page.keyboard.type(query, { delay: 30 });
  }

  async #chooseSuggestion() {
    await this.#suggestions.first().click();
  }

  async fillExpectations({ salary, monthly = false, experience, english, city } = {}) {
    await this.step('Fill job expectations', async () => {
      if (monthly) {
        await this.chooseMonthly();
      }

      if (salary !== undefined) {
        await this.fillSalary(salary);
      }

      if (experience) {
        await this.selectExperience(experience);
      }

      if (english) {
        await this.selectEnglishLevel(english);
      }

      if (city) {
        await this.selectLocation(city);
      }
    });
  }

  async fillSalary(amount) {
    await this.step(`Fill salary with ${amount}`, async () => {
      await this.#salaryInput.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await this.#salaryInput.click();
      await this.#salaryInput.press('Control+A');
      await this.#salaryInput.press('Backspace');
      await this.#salaryInput.pressSequentially(String(amount));
    });
  }

  async typeSalary(text) {
    await this.step(`Type salary ${text}`, async () => {
      await this.#salaryInput.click();
      await this.#salaryInput.press('Control+A');
      await this.#salaryInput.press('Backspace');
      await this.#salaryInput.pressSequentially(text);
    });
  }

  async chooseAnnual() {
    await this.step('Choose annual salary', async () => {
      await this.#period.choose('Annual');
    });
  }

  async chooseMonthly() {
    await this.step('Choose monthly salary', async () => {
      await this.#period.choose('Monthly');
    });
  }

  async searchExperience(query) {
    await this.step(`Search job experience for ${query}`, async () => {
      await this.#typeIntoSelect('job-experience', query);
    });
  }

  async selectExperience(experience) {
    await this.step(`Select job experience ${experience}`, async () => {
      await this.#experience.openByControl();
      await this.#experience.choose(experience);
    });
  }

  async searchEnglishLevel(query) {
    await this.step(`Search English level for ${query}`, async () => {
      await this.#typeIntoSelect('english-level', query);
    });
  }

  async selectEnglishLevel(level) {
    await this.step(`Select English level ${level}`, async () => {
      await this.#english.openByControl();
      await this.#english.choose(level);
    });
  }

  async chooseListedOption(name) {
    await this.step(`Choose ${name}`, async () => {
      await this.#english.choose(name);
    });
  }

  async searchLocation(query) {
    await this.step(`Search location for ${query}`, async () => {
      await this.#typePlace('location', query);
    });
  }

  async selectLocation(query) {
    await this.step(`Select location ${query}`, async () => {
      await this.#typePlace('location', query);
      await this.#suggestions.first().waitFor();
      await this.#chooseSuggestion();
    });
  }

  async searchOffices(query) {
    await this.step(`Search office cities for ${query}`, async () => {
      await this.#typePlace('cities-data', query);
    });
  }

  async selectOfficeCity(query) {
    await this.step(`Select office city ${query}`, async () => {
      await this.#typePlace('cities-data', query);
      await this.#suggestions.first().waitFor();
      await this.#chooseSuggestion();
    });
  }

  async #toggleEmployment(value) {
    const input = this.#employment(value);
    // The first click sometimes consumes hydration. The second is only if the checkbox has not changed.
    await this.#profileTitle.waitFor();
    const before = await input.isChecked();
    await input.evaluate((el) => el.click());

    if ((await input.isChecked()) === before) {
      await input.evaluate((el) => el.click());
    }
  }

  async clickOfficeBox() {
    await this.step('Click the office box', async () => {
      const square = this.#employment(EMPLOYMENT.office).locator('xpath=following-sibling::span');
      await square.scrollIntoViewIfNeeded();
      const box = await square.boundingBox();
      await this.page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    });
  }

  async chooseRemote() {
    await this.step('Choose remote', async () => {
      await this.#toggleEmployment(EMPLOYMENT.remote);
    });
  }

  async chooseOffice() {
    await this.step('Choose office', async () => {
      await this.#toggleEmployment(EMPLOYMENT.office);
    });
  }

  async dismissEntry() {
    await this.step('Leave the field without choosing an option', async () => {
      await this.page.keyboard.press('Escape');
      await this.#profileTitle.click();
    });
  }

  async save() {
    await this.step('Save and continue', async () => {
      await this.page.keyboard.press('Escape');
      await this.#saveButton.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await this.#saveButton.click();
    });
  }

  async assertSalary(amount) {
    await this.step(`Assert salary is ${amount}`, async () => {
      await expect(this.#salaryInput).toHaveValue(amount);
    });
  }

  async assertPeriod(period) {
    await this.step(`Assert ${period} salary is selected`, async () => {
      await this.#period.assertSelected(period);
    });
  }

  async assertOptions(names) {
    await this.step(`Assert options are ${names.join(', ')}`, async () => {
      await this.#experience.assertOptions(names);
    });
  }

  async assertSuggestionsInclude(text) {
    await this.step(`Assert a city suggestion contains ${text}`, async () => {
      await expect(this.#suggestions.filter({ hasText: text }).first()).toBeVisible();
    });
  }

  async assertExperience(experience) {
    await this.step(`Assert job experience is ${experience}`, async () => {
      await this.#experience.assertSingleValue(experience);
    });
  }

  async assertEnglishLevel(level) {
    await this.step(`Assert English level is ${level}`, async () => {
      await this.#english.assertSingleValue(level);
    });
  }

  async assertLocation(city) {
    await this.step(`Assert location is ${city}`, async () => {
      await expect(this.#field('location').locator('.select__single-value')).toHaveText(city);
    });
  }

  async assertOfficeCity(city) {
    await this.step(`Assert office city is ${city}`, async () => {
      await expect(this.#field('cities-data').locator('.select__multi-value__label')).toHaveText(city);
    });
  }

  async assertExperienceEmpty() {
    await this.step('Assert job experience is empty', async () => {
      await this.#experience.assertPlaceholder('Job experience');
      await this.#experience.assertEmptyInput();
    });
  }

  async assertLocationEmpty() {
    await this.step('Assert location is empty', async () => {
      await expect(this.#field('location').locator('.select__placeholder')).toHaveText('City');
      await expect(this.page.locator('#location')).toHaveValue('');
    });
  }

  async assertOfficesEmpty() {
    await this.step('Assert office cities stay on any city', async () => {
      await expect(this.#field('cities-data').locator('.select__placeholder')).toHaveText('Any city');
      await expect(this.#officesInput).toHaveValue('');
    });
  }

  async assertRemoteChecked() {
    await this.step('Assert remote is selected', async () => {
      await expect(this.#employment(EMPLOYMENT.remote)).toBeChecked();
    });
  }

  async assertRemoteUnchecked() {
    await this.step('Assert remote is not selected', async () => {
      await expect(this.#employment(EMPLOYMENT.remote)).not.toBeChecked();
    });
  }

  async assertOfficeChecked() {
    await this.step('Assert office is selected', async () => {
      await expect(this.#employment(EMPLOYMENT.office)).toBeChecked();
    });
  }

  async assertOfficeUnchecked() {
    await this.step('Assert office is not selected', async () => {
      await expect(this.#employment(EMPLOYMENT.office)).not.toBeChecked();
    });
  }

  async assertOfficesVisible() {
    await this.step('Assert desired offices locations are visible', async () => {
      await expect(this.page.getByText('Desired offices locations')).toBeVisible();
      await expect(this.#field('cities-data').locator('.select__placeholder')).toHaveText('Any city');
    });
  }

  async assertOfficesHidden() {
    await this.step('Assert desired offices locations are hidden', async () => {
      await expect(this.#officesInput).toBeHidden();
    });
  }

  async assertSalaryError(message) {
    await this.step(`Assert salary error ${message}`, async () => {
      await expect(this.#fieldError('salary', message)).toBeVisible();
    });
  }

  async assertNoSalaryError() {
    await this.step('Assert salary has no error', async () => {
      await expect(this.#salaryMeta()).toHaveText('');
    });
  }

  async assertRequired() {
    await this.step('Assert salary, experience and English are required', async () => {
      await expect(this.#salaryRequired).toBeVisible();
      await expect(this.#experienceRequired).toBeVisible();
      await expect(this.#englishRequired).toBeVisible();
      await expect(this.#locationRequired).toBeHidden();
      await expect(this.#employmentError).toHaveText('');
    });
  }

  async assertSalaryMissing() {
    await this.step('Assert salary is required', async () => {
      await expect(this.#salaryRequired).toBeVisible();
      await expect(this.#experienceRequired).toBeHidden();
      await expect(this.#englishRequired).toBeHidden();
      await expect(this.#locationRequired).toBeHidden();
    });
  }

  async assertExperienceMissing() {
    await this.step('Assert job experience is required', async () => {
      await expect(this.#experienceRequired).toBeVisible();
      await expect(this.#salaryRequired).toBeHidden();
      await expect(this.#englishRequired).toBeHidden();
      await expect(this.#locationRequired).toBeHidden();
    });
  }

  async assertEnglishMissing() {
    await this.step('Assert English level is required', async () => {
      await expect(this.#englishRequired).toBeVisible();
      await expect(this.#salaryRequired).toBeHidden();
      await expect(this.#experienceRequired).toBeHidden();
      await expect(this.#locationRequired).toBeHidden();
    });
  }

  async assertLocationRequired() {
    await this.step('Assert location is required', async () => {
      await expect(this.#salaryRequired).toBeHidden();
      await expect(this.#experienceRequired).toBeHidden();
      await expect(this.#englishRequired).toBeHidden();
      await expect(this.#locationRequired).toBeVisible();
      await expect(this.#employmentError).toHaveText('');
    });
  }

  async assertVisible() {
    await this.step('Assert job expectations form is visible', async () => {
      await expect(this.#salaryInput).toBeVisible();
      await expect(this.#salaryInput).toHaveValue('');
      await expect(this.#salaryInput).toHaveAttribute('placeholder', 'Desired salary in $');
      await expect(this.page.getByRole('button', { name: 'Annual', exact: true })).toBeVisible();
      await expect(this.page.getByRole('button', { name: 'Monthly', exact: true })).toBeVisible();
      await this.#experience.assertPlaceholder('Job experience');
      await this.#english.assertPlaceholder('English level');
      await expect(this.#field('location').locator('.select__placeholder')).toHaveText('City');
      await expect(this.page.getByText('remote', { exact: true })).toBeVisible();
      await expect(this.page.getByText('office', { exact: true })).toBeVisible();
      await expect(this.#saveButton).toBeVisible();
    });
  }
}
