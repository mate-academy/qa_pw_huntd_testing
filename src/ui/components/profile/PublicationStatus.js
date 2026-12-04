import { BaseComponent } from '../BaseComponent';
import { expect } from '@playwright/test';

/** Общая плашка публикации на превью кандидата и рекрутера. */
export class PublicationStatus extends BaseComponent {
  async assertUnpublished() {
    await expect(this.page.getByText('Not published', { exact: true })).toBeVisible();
  }

  async assertActive() {
    await expect(this.page.getByText('Active', { exact: true })).toBeVisible();
    await expect(this.page.getByText('Not published', { exact: true })).toBeHidden();
  }
}
