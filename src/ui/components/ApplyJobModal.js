import { test, expect } from '@playwright/test';
import { BaseComponent } from './BaseComponent.js';

export class ApplyJobModal extends BaseComponent {
  constructor(page) {
    super(page);

    this.title = page.getByText("Let's create a profile", {
      exact: true,
    });

    this.description = page.getByText('Create a profile to apply for a job', {
      exact: true,
    });

    this.container = this.title.locator(
      'xpath=ancestor::div[.//button and .//*[normalize-space(translate(text(), "ABCDEFGHIJKLMNOPQRSTUVWXYZ", "abcdefghijklmnopqrstuvwxyz"))="sign up"]][1]',
    );

    this.signUpButton = this.container
      .getByText(/^sign up$/i)
      .filter({ visible: true });

    this.closeButton = this.container
      .locator('button')
      .filter({ visible: true })
      .first();
  }

  async assertModalOpened() {
    await test.step('Verify apply job modal is opened', async () => {
      await expect(this.title).toBeVisible();
      await expect(this.description).toBeVisible();
      await expect(this.signUpButton).toBeVisible();
    });
  }

  async close() {
    await test.step('Close apply job modal', async () => {
      await this.closeButton.click();
    });
  }

  async assertModalClosed() {
    await test.step('Verify apply job modal is closed', async () => {
      await expect(this.title).toBeHidden();
      await expect(this.description).toBeHidden();
    });
  }
}
