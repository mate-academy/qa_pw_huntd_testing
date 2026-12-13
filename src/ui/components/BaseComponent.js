import { testStep } from '../../common/helpers/pw';

export class BaseComponent {
  constructor(page, userId) {
    this.page = page;
    this.userId = userId;
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }
}
