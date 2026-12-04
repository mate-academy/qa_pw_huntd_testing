import { BaseComponent } from '../BaseComponent';
import { expect } from '@playwright/test';

/** Переключатель Annual / Monthly на ожиданиях кандидата и на фильтрах рекрутера. */
export class SalaryPeriod extends BaseComponent {
  async choose(name) {
    await this.page.getByRole('button', { name, exact: true }).click();
  }

  async assertSelected(name) {
    await expect(this.page.getByRole('button', { name, exact: true })).toHaveClass(/is-active/);
  }
}
