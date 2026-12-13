import { BaseComponent } from '../BaseComponent';
import { expect } from '@playwright/test';
import { FormComposite, TextField } from '../composite/FormPart';

export class ExperienceForm extends BaseComponent {
  #addButton;
  #roleInput;
  #saveButton;
  #continueButton;
  #menu;
  #monthOptions;
  #workplaceText;
  #descriptionField;

  constructor(page, userId) {
    super(page, userId);

    this.#addButton = page.getByRole('button', { name: 'Add manually', exact: true });
    this.#roleInput = page.locator('#title');
    this.#workplaceText = new FormComposite([
      new TextField(this.#roleInput, 'role'),
      new TextField(page.locator('#companyName'), 'company'),
    ]);
    this.#descriptionField = new TextField(page.locator('#description'), 'description');
    this.#saveButton = page.locator('form').getByRole('button', { name: 'Save', exact: true });
    this.#continueButton = page.getByRole('button', { name: /save and continue/i });
    this.#menu = page.locator('.select__menu');
    this.#monthOptions = this.#menu.locator('.select__option');
  }

  #monthControl(inputId) {
    return this.page.locator(`#${inputId}`).locator('xpath=ancestor::div[contains(@class,"select__control")]');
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

  async selectMonth(inputId, month) {
    await this.step(`Select ${month}`, async () => {
      await this.#openMonth(inputId);
      await this.#monthOptions.getByText(month, { exact: true }).click();
    });
  }

  async fillYear(name, year) {
    await this.step(`Fill ${name} with ${year}`, async () => {
      const input = this.page.locator(`input[name="${name}"]`);
      await input.click();
      await input.press('Control+A');
      await input.press('Backspace');
      await input.pressSequentially(String(year));
    });
  }

  async fillWorkplace({ role, company, startMonth, startYear, description } = {}) {
    await this.step('Fill workplace', async () => {
      await this.#workplaceText.fill({ role, company });
      await this.selectMonth('startMonth', startMonth);
      await this.fillYear('startYear', startYear);
      await this.#descriptionField.fill({ description });
    });
  }

  async save() {
    await this.step('Save workplace', async () => {
      await this.#saveButton.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await this.#saveButton.click();
    });
  }

  async continue() {
    await this.step('Save and continue', async () => {
      await this.#continueButton.evaluate((el) => el.scrollIntoView({ block: 'center' }));
      await this.#continueButton.click();
    });
  }
}
