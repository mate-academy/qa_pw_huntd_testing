import { BaseComponent } from '../BaseComponent';
import { expect } from '@playwright/test';
import { ERROR } from '../../../common/testData/candidateBio';
import { field, fieldError } from '../formField';
import { FormComposite, TextField } from '../composite/FormPart';

const ACHIEVEMENTS_PLACEHOLDER = 'What were the key results that you helped your product to achieve? How did you contribute to these key results?';
const EXPECTATIONS_PLACEHOLDER = 'What do you expect from your next job? Anything you want to avoid there?';

export class BioForm extends BaseComponent {
  #achievementsInput;
  #expectationsInput;
  #saveButton;
  #achievementsRequired;
  #fields;

  constructor(page, userId) {
    super(page, userId);

    this.#achievementsInput = page.locator('#achievements');
    this.#expectationsInput = page.locator('#workExpectations');
    this.#fields = new FormComposite([
      new TextField(this.#achievementsInput, 'achievements'),
      new TextField(this.#expectationsInput, 'workExpectations'),
    ]);
    this.#saveButton = page.getByRole('button', { name: /save and continue/i });
    this.#achievementsRequired = fieldError(page, 'achievements', ERROR.achievements);
  }

  #field(inputId) {
    return field(this.page, inputId);
  }

  async fill({ achievements, expectations, workExpectations } = {}) {
    await this.step('Fill bio', async () => {
      await this.#fields.fill({
        achievements,
        workExpectations: workExpectations ?? expectations,
      });
    });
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
      await this.#fields.assertVisible();
      await expect(this.#field('achievements').locator('label')).toHaveText('Achievements / Key results');
      await expect(this.#achievementsInput).toBeVisible();
      await expect(this.#achievementsInput).toHaveValue('');
      await expect(this.#achievementsInput).toHaveAttribute('placeholder', ACHIEVEMENTS_PLACEHOLDER);
      await expect(this.#field('workExpectations').locator('label')).toHaveText('Expectations from work (optional)');
      await expect(this.#expectationsInput).toBeVisible();
      await expect(this.#expectationsInput).toHaveValue('');
      await expect(this.#expectationsInput).toHaveAttribute('placeholder', EXPECTATIONS_PLACEHOLDER);
      await expect(this.page.getByRole('button', { name: 'Example', exact: true })).toHaveCount(2);
      await expect(this.page.getByText('Those who fill in good achievements are contacted 5x more often')).toBeVisible();
      await expect(this.page.getByRole('link', { name: 'Frontend Engineer' })).toBeVisible();
      await expect(this.page.getByRole('link', { name: 'Mobile Engineer' })).toBeVisible();
      await expect(this.page.getByRole('link', { name: 'Backend Engineer' })).toBeVisible();
      await expect(this.#saveButton).toBeVisible();
    });
  }
}
