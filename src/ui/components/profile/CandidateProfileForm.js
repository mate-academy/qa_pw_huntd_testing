import { BaseComponent } from '../BaseComponent';
import { expect } from '@playwright/test';

const POSITION_REQUIRED = 'Position is required';
const POSITION_BLANK = "This field can't be empty";
const ROLE_REQUIRED = 'Select at least 1 role';
const SKILLS_MIN = 'Select at least 5 skills';
const SKILLS_MAX = 'Max amount of technologies is 15';

export class CandidateProfileForm extends BaseComponent {
  #positionInput;
  #rolesRoot;
  #rolesInput;
  #skillsRoot;
  #skillsInput;
  #menu;
  #saveButton;
  #positionRequired;
  #positionBlank;
  #roleRequired;
  #skillsMinError;
  #skillsMaxError;

  constructor(page, userId = 0) {
    super(page, userId);

    this.#positionInput = page.locator('#position');
    this.#rolesRoot = page.locator('[for="specializations"]').locator('..');
    this.#rolesInput = page.locator('#specializations');
    this.#skillsRoot = page.locator('[for="technologies"]').locator('..');
    this.#skillsInput = page.locator('#technologies');
    this.#menu = page.locator('.select__menu');
    this.#saveButton = page.getByRole('button', { name: /save and continue/i });
    this.#positionRequired = this.#fieldError('position', POSITION_REQUIRED);
    this.#positionBlank = this.#fieldError('position', POSITION_BLANK);
    this.#roleRequired = this.#fieldError('specializations', ROLE_REQUIRED);
    this.#skillsMinError = this.#fieldError('technologies', SKILLS_MIN);
    this.#skillsMaxError = this.#fieldError('technologies', SKILLS_MAX);
  }

  #fieldError(inputId, text) {
    const escaped = text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    return this.page
      .locator(`[for="${inputId}"]`)
      .locator('..')
      .locator('[class*=FormField_metaBlock]')
      .filter({ hasText: new RegExp(`^${escaped}$`) });
  }

  #tags(root) {
    return root.locator('.select__multi-value__label');
  }

  #tag(root, name) {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    return root.locator('.select__multi-value').filter({
      hasText: new RegExp(`^${escaped}$`),
    });
  }

  async #openRoles() {
    if (await this.#menu.isVisible()) {
      return;
    }

    // Подсказка скиллов лежит поверх поля ролей с opacity 0 и перехватывает клик.
    // Плюс справа от поля остаётся доступным.
    const plus = this.#rolesRoot.locator('.icon-plus');
    await plus.evaluate((el) => el.scrollIntoView({ block: 'center' }));
    const box = await plus.boundingBox();
    await this.page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    await expect(this.#menu).toBeVisible();
  }

  async #chooseOption(name) {
    const option = this.#menu.locator('.select__option').getByText(name, { exact: true });
    await option.click({ timeout: 5000 });
  }

  async #skillResults(query) {
    const response = this.page.waitForResponse((res) => {
      if (!res.url().includes('/graphql')) {
        return false;
      }

      try {
        const body = JSON.parse(res.request().postData() || '');
        return body.operationName === 'technologies' && body.variables?.query === query;
      } catch {
        return false;
      }
    });

    await this.#skillsInput.fill(query);
    await response;
  }

  async fillPosition(position) {
    await this.step(`Fill desired position with ${position}`, async () => {
      await this.#positionInput.fill(position);
    });
  }

  async openRoles() {
    await this.step('Open desired roles', async () => {
      await this.#openRoles();
    });
  }

  async searchRoles(query) {
    await this.step(`Search desired roles for ${query}`, async () => {
      await this.#openRoles();
      await this.#rolesInput.fill(query);
    });
  }

  async selectRole(name) {
    await this.step(`Select role ${name}`, async () => {
      await this.#openRoles();
      await this.#rolesInput.fill(name);
      await this.#chooseOption(name);
      await expect(this.#tag(this.#rolesRoot, name)).toBeVisible();
      await this.page.keyboard.press('Escape');
    });
  }

  async searchSkills(query) {
    await this.step(`Search core technical skills for ${query}`, async () => {
      await this.#skillsInput.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await this.#skillResults(query);
    });
  }

  async selectSkill(name) {
    await this.step(`Select skill ${name}`, async () => {
      await this.#skillsInput.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await this.#skillResults(name);
      await this.#chooseOption(name);
      await expect(this.#tag(this.#skillsRoot, name)).toBeVisible();
    });
  }

  async selectSkillAlignedWithRoles(query) {
    await this.step('Select the skill option aligned with desired roles', async () => {
      await this.#skillsInput.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await this.#skillResults(query);
      const option = await this.#skillOptionCoveredByRoles();
      const name = (await option.innerText()).trim();
      await option.click({ timeout: 5000 });
      await expect(this.#tag(this.#skillsRoot, name)).toBeVisible();
    });
  }

  async #skillOptionCoveredByRoles() {
    const roles = await this.#rolesRoot.boundingBox();
    const options = this.#menu.locator('.select__option');
    const count = await options.count();

    for (let index = 0; index < count; index += 1) {
      const option = options.nth(index);
      const box = await option.boundingBox();
      const overlaps = box.y < roles.y + roles.height && box.y + box.height > roles.y;

      if (!overlaps) {
        continue;
      }

      const covered = await option.evaluate((element, point) => {
        const top = document.elementFromPoint(point.x, point.y);

        return top !== element && !element.contains(top);
      }, {
        x: box.x + box.width / 2,
        y: box.y + box.height / 2,
      });

      if (covered) {
        return option;
      }
    }

    throw new Error('No skill option is covered by the desired roles field');
  }

  async removeRole(name) {
    await this.step(`Remove role ${name}`, async () => {
      await this.#clickTagRemove(this.#rolesRoot, name);
    });
  }

  async removeSkill(name) {
    await this.step(`Remove skill ${name}`, async () => {
      await this.#clickTagRemove(this.#skillsRoot, name);
    });
  }

  async #clickTagRemove(root, name) {
    const remove = this.#tag(root, name).locator('.select__multi-value__remove');
    await remove.scrollIntoViewIfNeeded();
    const box = await remove.boundingBox();
    await this.page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
  }

  async clearRoles() {
    await this.step('Clear all desired roles', async () => {
      await this.#rolesRoot.locator('.select__clear-indicator').click();
    });
  }

  async clearSkills() {
    await this.step('Clear all core technical skills', async () => {
      await this.#skillsRoot.locator('.select__clear-indicator').click();
    });
  }

  /**
   * Клик сразу за кареткой выбранной роли.
   * Само поле ввода после выбора сжимается до пары пикселей.
   */
  async clickBesideSelectedRole() {
    await this.step('Click next to the selected role', async () => {
      await this.page.keyboard.press('Escape');
      const control = this.#rolesRoot.locator('.select__control');
      await control.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      const box = await this.#rolesInput.boundingBox();
      await this.page.mouse.click(box.x + box.width + 12, box.y + box.height / 2);
    });
  }

  async typeIntoFocusedField(text) {
    await this.step(`Type ${text}`, async () => {
      await this.page.keyboard.type(text);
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
      await expect(this.#tags(this.#rolesRoot)).toHaveText(names);
    });
  }

  async assertSkills(names) {
    await this.step(`Assert core technical skills are ${names.join(', ') || 'empty'}`, async () => {
      await expect(this.#tags(this.#skillsRoot)).toHaveText(names);
    });
  }

  async assertRoleOptions(names) {
    await this.step(`Assert role options are ${names.join(', ')}`, async () => {
      await expect(this.#menu.locator('.select__option')).toHaveText(names);
    });
  }

  async assertNoRoleOptions() {
    await this.step('Assert desired roles have no matches', async () => {
      await expect(this.#menu).toHaveText('No options');
    });
  }

  async assertSkillOffered(name) {
    await this.step(`Assert skill ${name} is offered`, async () => {
      await expect(this.#menu.locator('.select__option').getByText(name, { exact: true })).toBeVisible();
    });
  }

  async assertSkillNotOffered(name) {
    await this.step(`Assert skill ${name} is not offered`, async () => {
      await expect(this.#menu.locator('.select__option').getByText(name, { exact: true })).toHaveCount(0);
    });
  }

  async assertNoSkillOptions() {
    await this.step('Assert core technical skills have no matches', async () => {
      await expect(this.#menu.locator('.select__option')).toHaveCount(0);
    });
  }

  async assertFocusedQuery({ roles, skills }) {
    await this.step('Assert where the typed text landed', async () => {
      await expect.soft(this.#rolesInput).toHaveValue(roles);
      await expect.soft(this.#skillsInput).toHaveValue(skills);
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
      await expect(this.#rolesRoot.getByText('Select roles', { exact: true })).toBeVisible();
      await expect(this.#skillsRoot.getByText('Type and select strongest tech skills', { exact: true })).toBeVisible();
      await expect(this.#saveButton).toBeVisible();
    });
  }
}
