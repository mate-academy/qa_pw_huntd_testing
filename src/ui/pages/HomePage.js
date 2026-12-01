import { BasePage } from './BasePage.js';

export class HomePage extends BasePage {
  constructor(page) {
    super(page);
  }

  async open() {
    await super.open('/');
  }
}
