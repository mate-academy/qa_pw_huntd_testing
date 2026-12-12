import { BaseComponent } from '../BaseComponent';
import { SelectField } from '../profile/SelectField';
import { ROLES } from '../../../common/testData/candidateProfile';
import { expect } from '@playwright/test';

/**
 * The candidate filter: role, technologies, experience, English, location.
 * The same block on /profile/perfect-candidate, /developers and /candidates.
 * The page on the list keeps a second copy of the form for a narrow screen, it is hidden.
*/
export class CandidateSearchForm extends BaseComponent {
  #roles;
  #technologies;
  #experience;
  #english;
  #locations;
  #form;

  constructor(page, userId) {
    super(page, userId);

    this.#form = page.locator('form:visible');
    const form = this.#form;

    this.#roles = new SelectField(page, userId, 'specializations', form);
    this.#technologies = new SelectField(page, userId, 'technologies', form);
    this.#experience = new SelectField(page, userId, 'job-experiences', form);
    this.#english = new SelectField(page, userId, 'english-levels', form);
    this.#locations = new SelectField(page, userId, 'locations', form);
  }

  get roles() {
    return this.#roles;
  }

  get technologies() {
    return this.#technologies;
  }

  get experience() {
    return this.#experience;
  }

  get english() {
    return this.#english;
  }

  get locations() {
    return this.#locations;
  }

  async openRoles() {
    await this.step('Open roles', async () => {
      await this.#roles.openByControl();
    });
  }

  async selectRole(name) {
    await this.step(`Select role ${name}`, async () => {
      await this.#roles.selectByControl(name);
    });
  }

  async selectTechnology(name) {
    await this.step(`Select technology ${name}`, async () => {
      await this.#technologies.selectTechnology(name);
      await this.#technologies.closeIfOpen();
    });
  }

  async openExperience() {
    await this.step('Open job experience', async () => {
      await this.#experience.openByControl();
    });
  }

  async selectExperience(name) {
    await this.step(`Select job experience ${name}`, async () => {
      await this.#experience.openByControl();
      await this.#experience.choose(name);
      await this.#experience.closeIfOpen();
    });
  }

  async openEnglish() {
    await this.step('Open English level', async () => {
      await this.#english.openByControl();
    });
  }

  async selectEnglish(name) {
    await this.step(`Select English level ${name}`, async () => {
      await this.#english.openByControl();
      await this.#english.choose(name);
      await this.#english.closeIfOpen();
    });
  }

  async removeTechnology(name) {
    await this.step(`Remove technology ${name}`, async () => {
      await this.#technologies.remove(name);
    });
  }

  async assertRoleOptions(names) {
    await this.step(`Assert role options are ${names.join(', ')}`, async () => {
      await this.#roles.assertOptions(names);
    });
  }

  async assertRole(name) {
    await this.step(`Assert role is ${name}`, async () => {
      await this.#roles.assertTags([name]);
    });
  }

  async assertTechnology(name) {
    await this.step(`Assert technology is ${name}`, async () => {
      await this.#technologies.assertTags([name]);
    });
  }

  async assertTechnologies(names) {
    await this.step(`Assert technologies are ${names.join(', ')}`, async () => {
      await this.#technologies.assertTags(names);
    });
  }

  async assertExperienceOptions(names) {
    await this.step(`Assert job experience options are ${names.join(', ')}`, async () => {
      await this.#experience.assertOptions(names);
    });
  }

  async assertExperience(name) {
    await this.step(`Assert job experience is ${name}`, async () => {
      await this.#experience.assertSingleValue(name);
    });
  }

  async assertEnglishOptions(names) {
    await this.step(`Assert English levels are ${names.join(', ')}`, async () => {
      await this.#english.assertOptions(names);
    });
  }

  async assertEnglish(name) {
    await this.step(`Assert English level is ${name}`, async () => {
      await this.#english.assertSingleValue(name);
    });
  }

  // The Job experience field disappears on this filter if the user already has a candidate profile.
  async assertEmpty() {
    await this.step('Assert the candidate filter is empty', async () => {
      const form = this.#form;

      await expect(this.#roles.tags()).toHaveCount(0);
      await expect(this.#technologies.tags()).toHaveCount(0);
      await expect(this.#roles.root.getByText('Select roles', { exact: true })).toBeVisible();
      await expect(this.#technologies.root.getByText('Type or select technologies', { exact: true })).toBeVisible();
      await this.#english.assertPlaceholder('English level');
      await expect(form.getByText('Desired base salary', { exact: true })).toBeVisible();
      await expect(form.getByRole('button', { name: 'Annual', exact: true })).toBeVisible();
      await expect(form.getByRole('button', { name: 'Monthly', exact: true })).toBeVisible();
      await expect(form.getByRole('button', { name: 'Timezone', exact: true })).toBeVisible();
      await expect(form.getByRole('button', { name: 'Country/city', exact: true })).toBeVisible();
    });
  }

  async assertCanChangeRole() {
    await this.step('Assert a role can be chosen', async () => {
      await this.openRoles();
      await this.assertRoleOptions(ROLES);
      await this.#roles.closeIfOpen();
    });
  }

  async assertSelected({ role, technologies }) {
    await this.step('Assert the candidate filter is filled', async () => {
      if (role) {
        await this.#roles.assertTags([role]);
      } else {
        await expect(this.#roles.tags()).toHaveCount(0);
      }

      await this.#technologies.assertTags(technologies);
    });
  }
}
