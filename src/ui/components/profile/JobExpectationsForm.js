import { BaseComponent } from '../BaseComponent';
import { SelectField } from './SelectField';
import { SalaryPeriod } from './SalaryPeriod';
import { expect } from '@playwright/test';
import { field } from '../formField';

export class JobExpectationsForm extends BaseComponent {
  #salaryInput;
  #experience;
  #english;
  #period;
  #suggestions;
  #saveButton;

  constructor(page, userId) {
    super(page, userId);

    this.#salaryInput = page.locator('#salary');
    this.#experience = new SelectField(page, userId, 'job-experience');
    this.#english = new SelectField(page, userId, 'english-level');
    this.#period = new SalaryPeriod(page, userId);
    this.#suggestions = page.locator('.pac-item');
    this.#saveButton = page.getByRole('button', { name: /save and continue/i });
  }

  #location() {
    return field(this.page, 'location');
  }

  async fillExpectations({ salary, monthly = false, experience, english, city } = {}) {
    await this.step('Fill job expectations', async () => {
      if (monthly) {
        await this.chooseMonthly();
      }

      await this.fillSalary(salary);
      await this.selectExperience(experience);
      await this.selectEnglishLevel(english);
      await this.selectLocation(city);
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

  async chooseMonthly() {
    await this.step('Choose monthly salary', async () => {
      await this.#period.choose('Monthly');
    });
  }

  async selectExperience(experience) {
    await this.step(`Select job experience ${experience}`, async () => {
      await this.#experience.openByControl();
      await this.#experience.choose(experience);
    });
  }

  async selectEnglishLevel(level) {
    await this.step(`Select English level ${level}`, async () => {
      await this.#english.openByControl();
      await this.#english.choose(level);
    });
  }

  async selectLocation(query) {
    await this.step(`Select location ${query}`, async () => {
      const control = this.#location().locator('.select__control');
      await control.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      const box = await control.boundingBox();
      await this.page.mouse.click(box.x + 40, box.y + box.height / 2);
      await this.page.keyboard.type(query, { delay: 30 });
      await this.#suggestions.first().click();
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
      await expect(this.#location().locator('.select__single-value')).toHaveText(city);
    });
  }
}
