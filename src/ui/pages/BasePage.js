import { test } from '@playwright/test';
import { Header } from '../components/Header.js';

export class BasePage {
  constructor(page) {
    this.page = page;
    this.header = new Header(page);
  }

  async open(path = '/') {
    await test.step(`Open page: ${path}`, async () => {
      await this.page.goto(path);
    });
  }
}
