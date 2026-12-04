import { BasePage } from '../BasePage';
import { expect } from '@playwright/test';

/** Общий каркас превью профиля: гостя уводит на вход. */
export class PreviewPage extends BasePage {
  async assertRedirectedToSignIn() {
    await this.step('Assert guest is sent to sign in', async () => {
      await expect(this.page).toHaveURL(/\/sign-in\?redirectUrl=/);
    });
  }
}
