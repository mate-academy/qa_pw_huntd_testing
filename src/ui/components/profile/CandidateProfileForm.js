import { BaseComponent } from '../BaseComponent';
import { SelectField } from './SelectField';
import { expect } from '@playwright/test';
import { fieldError } from '../formField';

const POSITION_REQUIRED = 'Position is required';
const POSITION_BLANK = "This field can't be empty";
const ROLE_REQUIRED = 'Select at least 1 role';
const SKILLS_MIN = 'Select at least 5 skills';
const SKILLS_MAX = 'Max amount of technologies is 15';

export class CandidateProfileForm extends BaseComponent {
  #positionInput;
  #roles;
  #skills;
  #saveButton;
  #positionRequired;
  #positionBlank;
  #roleRequired;
  #skillsMinError;
  #skillsMaxError;

  constructor(page, userId) {
    super(page, userId);

    this.#positionInput = page.locator('#position');
    this.#roles = new SelectField(page, userId, 'specializations');
    this.#skills = new SelectField(page, userId, 'technologies');
    this.#saveButton = page.getByRole('button', { name: /save and continue|save changes/i });
    this.#positionRequired = fieldError(page, 'position', POSITION_REQUIRED);
    this.#positionBlank = fieldError(page, 'position', POSITION_BLANK);
    this.#roleRequired = fieldError(page, 'specializations', ROLE_REQUIRED);
    this.#skillsMinError = fieldError(page, 'technologies', SKILLS_MIN);
    this.#skillsMaxError = fieldError(page, 'technologies', SKILLS_MAX);
  }

  async fillPosition(position) {
    await this.step(`Fill desired position with ${position}`, async () => {
      await this.#positionInput.fill(position);
    });
  }

  async selectRole(name) {
    await this.step(`Select role ${name}`, async () => {
      await this.#roles.selectByPlus(name);
    });
  }

  async selectSkill(name) {
    await this.step(`Select skill ${name}`, async () => {
      await this.#skills.selectTechnology(name);
    });
  }

  async save() {
    await this.step('Save and continue', async () => {
      await this.page.keyboard.press('Escape');
      await this.#saveButton.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await this.#saveButton.click();
    });
  }

  async assertPosition(position) {
    await this.step(`Assert desired position is ${position}`, async () => {
      await expect(this.#positionInput).toHaveValue(position);
    });
  }

  async assertPositionCannotBeBlank() {
    await this.step('Assert position cannot be blank', async () => {
      await expect(this.#positionBlank).toBeVisible();
      await expect(this.#roleRequired).toBeHidden();
      await expect(this.#skillsMinError).toBeHidden();
    });
  }

  async assertRoles(names) {
    await this.step(`Assert desired roles are ${names.join(', ') || 'empty'}`, async () => {
      await this.#roles.assertTags(names);
    });
  }

  async assertSkills(names) {
    await this.step(`Assert core technical skills are ${names.join(', ') || 'empty'}`, async () => {
      await this.#skills.assertTags(names);
    });
  }

  async assertRequired() {
    await this.step('Assert position, role and skills are required', async () => {
      await expect(this.#positionRequired).toBeVisible();
      await expect(this.#roleRequired).toBeVisible();
      await expect(this.#skillsMinError).toBeVisible();
    });
  }

  async assertRoleAndSkillsRequired() {
    await this.step('Assert role and skills are required', async () => {
      await expect(this.#positionRequired).toBeHidden();
      await expect(this.#roleRequired).toBeVisible();
      await expect(this.#skillsMinError).toBeVisible();
    });
  }

  async assertPositionAndSkillsRequired() {
    await this.step('Assert position and skills are required', async () => {
      await expect(this.#positionRequired).toBeVisible();
      await expect(this.#roleRequired).toBeHidden();
      await expect(this.#skillsMinError).toBeVisible();
    });
  }

  async assertPositionAndRoleRequired() {
    await this.step('Assert position and role are required', async () => {
      await expect(this.#positionRequired).toBeVisible();
      await expect(this.#roleRequired).toBeVisible();
      await expect(this.#skillsMinError).toBeHidden();
    });
  }

  async assertSkillsRequired() {
    await this.step('Assert at least 5 skills are required', async () => {
      await expect(this.#positionRequired).toBeHidden();
      await expect(this.#roleRequired).toBeHidden();
      await expect(this.#skillsMinError).toBeVisible();
      await expect(this.#skillsMaxError).toBeHidden();
    });
  }

  async assertTooManySkills() {
    await this.step('Assert at most 15 skills are allowed', async () => {
      await expect(this.#positionRequired).toBeHidden();
      await expect(this.#roleRequired).toBeHidden();
      await expect(this.#skillsMinError).toBeHidden();
      await expect(this.#skillsMaxError).toBeVisible();
    });
  }

  async assertVisible() {
    await this.step('Assert profile information form is visible', async () => {
      await expect(this.#positionInput).toBeVisible();
      await expect(this.#positionInput).toHaveValue('');
      await expect(this.#positionInput).toHaveAttribute('placeholder', 'Example: Senior Java Engineer');
      await expect(this.#roles.root.getByText('Select roles', { exact: true })).toBeVisible();
      await expect(this.#skills.root.getByText('Type and select strongest tech skills', { exact: true })).toBeVisible();
      await expect(this.#saveButton).toBeVisible();
    });
  }
}
