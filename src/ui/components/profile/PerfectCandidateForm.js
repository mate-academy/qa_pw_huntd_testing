import { CandidateSearchForm } from '../candidates/CandidateSearchForm';
import { SalaryPeriod } from './SalaryPeriod';
import { SALARY_RANGE, TIMEZONE_RANGE } from '../../../common/testData/perfectCandidate';
import { expect } from '@playwright/test';

/** Фильтр первого поиска рекрутера: общие поля кандидата плюс зарплата и кнопка Next. */
export class PerfectCandidateForm extends CandidateSearchForm {
  #period;
  #salaryRange;
  #timezoneRange;
  #next;

  constructor(page, userId) {
    super(page, userId);

    this.#period = new SalaryPeriod(page, userId);
    this.#salaryRange = page.locator('label[for="salary-range"]').locator('..').locator('[class*=sliderValues]');
    this.#timezoneRange = page.getByText(TIMEZONE_RANGE, { exact: true });
    this.#next = page.getByRole('button', { name: 'Next', exact: true });
  }

  async chooseMonthly() {
    await this.step('Choose monthly salary', async () => {
      await this.#period.choose('Monthly');
    });
  }

  async chooseCountry() {
    await this.step('Choose country or city', async () => {
      await this.page.getByRole('button', { name: 'Country/city', exact: true }).click();
      await expect(this.page.getByText('Select city or country', { exact: true })).toBeVisible();
    });
  }

  async next() {
    await this.step('Continue to matching engineers', async () => {
      await this.#next.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await this.#next.click();
    });
  }

  async assertSalaryRange(range) {
    await this.step(`Assert salary range is ${range}`, async () => {
      await expect(this.#salaryRange).toHaveText(range);
    });
  }

  async assertMonthly() {
    await this.step('Assert monthly salary is selected', async () => {
      await this.#period.assertSelected('Monthly');
      await expect(this.#salaryRange).toHaveText(SALARY_RANGE.monthly);
    });
  }

  async assertNextDisabled() {
    await this.step('Assert next stays disabled', async () => {
      await expect(this.#next).toBeDisabled();
    });
  }

  async assertNextEnabled() {
    await this.step('Assert next is enabled', async () => {
      await expect(this.#next).toBeEnabled();
    });
  }

  async assertTimezone() {
    await this.step('Assert timezone filter is visible', async () => {
      await expect(this.page.getByRole('button', { name: 'Timezone', exact: true })).toHaveClass(/is-active/);
      await expect(this.page.getByText('Show map', { exact: true })).toBeVisible();
      await expect(this.#timezoneRange).toBeVisible();
      await expect(this.locations.input).toBeHidden();
    });
  }

  async assertCountry() {
    await this.step('Assert country or city filter is visible', async () => {
      await expect(this.page.getByRole('button', { name: 'Country/city', exact: true })).toHaveClass(/is-active/);
      await expect(this.page.getByText('Select city or country', { exact: true })).toBeVisible();
      await expect(this.locations.input).toBeVisible();
      await expect(this.locations.input).toHaveAttribute('placeholder', 'Enter a location');
      await expect(this.#timezoneRange).toBeHidden();
    });
  }

  async assertVisible() {
    await this.step('Assert perfect candidate filters are visible', async () => {
      await expect(this.roles.root.getByText('Select roles', { exact: true })).toBeVisible();
      await expect(this.technologies.root.getByText('Type or select technologies', { exact: true })).toBeVisible();
      await this.#period.assertSelected('Annual');
      await expect(this.page.getByRole('button', { name: 'Monthly', exact: true })).toBeVisible();
      await expect(this.#salaryRange).toHaveText(SALARY_RANGE.annual);
      await this.experience.assertPlaceholder('Job experience');
      await this.english.assertPlaceholder('English level');
      await expect(this.page.getByRole('button', { name: 'Country/city', exact: true })).toBeVisible();
      await expect(this.#next).toBeVisible();
      await this.assertTimezone();
      await this.assertNextDisabled();
    });
  }
}
