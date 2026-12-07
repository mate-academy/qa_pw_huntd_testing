import { BaseComponent } from '../BaseComponent';
import { expect } from '@playwright/test';

/** Переключатель Annual / Monthly на ожиданиях кандидата и на фильтрах рекрутера. */
export class SalaryPeriod extends BaseComponent {
  #button(name) {
    return this.page.getByRole('button', { name, exact: true });
  }

  async choose(name) {
    await this.#button(name).click();
  }

  async assertSelected(name) {
    await expect(this.#button(name)).toHaveClass(/is-active/);
  }
}
