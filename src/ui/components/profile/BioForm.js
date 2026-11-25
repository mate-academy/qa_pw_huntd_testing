import { BaseComponent } from '../BaseComponent';
import { expect } from '@playwright/test';
import { ERROR } from '../../../common/testData/candidateBio';

const ACHIEVEMENTS_PLACEHOLDER = 'What were the key results that you helped your product to achieve? How did you contribute to these key results?';
const EXPECTATIONS_PLACEHOLDER = 'What do you expect from your next job? Anything you want to avoid there?';

export class BioForm extends BaseComponent {
  #achievementsInput;
  #expectationsInput;
  #saveButton;
  #achievementsRequired;

  constructor(page, userId = 0) {
    super(page, userId);

    this.#achievementsInput = page.locator('#achievements');
    this.#expectationsInput = page.locator('#workExpectations');
    this.#saveButton = page.getByRole('button', { name: /save and continue/i });
    this.#achievementsRequired = this.#fieldError('achievements', ERROR.achievements);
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

  async fillAchievements(achievements) {
    await this.step(`Fill achievements with ${achievements}`, async () => {
      await this.#achievementsInput.fill(achievements);
    });
  }

  async fillExpectations(expectations) {
    await this.step(`Fill work expectations with ${expectations}`, async () => {
      await this.#expectationsInput.fill(expectations);
    });
  }

  async save() {
    await this.step('Save and continue', async () => {
      await this.#saveButton.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await this.#saveButton.click();
    });
  }

  async assertAchievements(achievements) {
    await this.step(`Assert achievements are ${achievements || 'empty'}`, async () => {
      await expect(this.#achievementsInput).toHaveValue(achievements);
    });
  }

  async assertExpectations(expectations) {
    await this.step(`Assert work expectations are ${expectations || 'empty'}`, async () => {
      await expect(this.#expectationsInput).toHaveValue(expectations);
    });
  }

  async assertAchievementsRequired() {
    await this.step('Assert achievements are required', async () => {
      await expect(this.#achievementsRequired).toBeVisible();
    });
  }

  async assertVisible() {
    await this.step('Assert bio form is visible', async () => {
      await expect(this.#field('achievements').locator('label')).toHaveText('Achievements / Key results');
      await expect(this.#achievementsInput).toBeVisible();
      await expect(this.#achievementsInput).toHaveValue('');
      await expect(this.#achievementsInput).toHaveAttribute('placeholder', ACHIEVEMENTS_PLACEHOLDER);
      await expect(this.#field('workExpectations').locator('label')).toHaveText('Expectations from work (optional)');
      await expect(this.#expectationsInput).toBeVisible();
      await expect(this.#expectationsInput).toHaveValue('');
      await expect(this.#expectationsInput).toHaveAttribute('placeholder', EXPECTATIONS_PLACEHOLDER);
      await expect(this.page.getByRole('button', { name: 'Example', exact: true })).toHaveCount(2);
      await expect(this.#saveButton).toBeVisible();
    });
  }
}
