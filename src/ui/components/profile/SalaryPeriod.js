import { BaseComponent } from '../BaseComponent';

export class SalaryPeriod extends BaseComponent {
  async choose(name) {
    await this.page.getByRole('button', { name, exact: true }).click();
  }
}
