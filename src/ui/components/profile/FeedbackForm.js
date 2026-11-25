import { BaseComponent } from '../BaseComponent';
import { expect } from '@playwright/test';
import { DEFAULT_SCORE } from '../../../common/testData/candidateFeedback';

export class FeedbackForm extends BaseComponent {
  #slider;
  #scale;
  #comment;
  #sendButton;
  #sent;

  constructor(page, userId = 0) {
    super(page, userId);

    this.#slider = page.getByRole('slider');
    this.#scale = page.locator('.rc-slider-mark');
    this.#comment = page.locator('#description');
    this.#sendButton = page.getByRole('button', { name: 'Send', exact: true });
  }

  async selectScore(score) {
    await this.step(`Select score ${score}`, async () => {
      await this.#scale.getByText(String(score), { exact: true }).click();
      await expect(this.#slider).toHaveAttribute('aria-valuenow', String(score));
    });
  }

  async fillComment(comment) {
    await this.step(`Fill feedback comment with ${comment}`, async () => {
      await this.#comment.fill(comment);
    });
  }

  async send() {
    await this.step('Send feedback', async () => {
      const pending = this.page.waitForRequest((request) => {
        const data = request.postData() || '';
        return request.method() === 'POST' && data.includes('sendFeedback');
      });

      await this.#sendButton.click();
      this.#sent = JSON.parse((await pending).postData()).variables;
    });
  }

  async assertSent({ score, comment }) {
    await this.step(`Assert feedback sent score ${score}`, async () => {
      expect(this.#sent).toEqual({
        title: `[Score: ${score}] Sign Up flow feedback`,
        body: comment,
      });
    });
  }

  async assertVisible() {
    await this.step('Assert feedback form is visible', async () => {
      await expect(this.#slider).toBeVisible();
      await expect(this.#slider).toHaveAttribute('aria-valuemin', '0');
      await expect(this.#slider).toHaveAttribute('aria-valuemax', '10');
      await expect(this.#slider).toHaveAttribute('aria-valuenow', String(DEFAULT_SCORE));
      await expect(this.#scale.getByText('0', { exact: true })).toBeVisible();
      await expect(this.#scale.getByText('10', { exact: true })).toBeVisible();
      await expect(this.#comment).toBeVisible();
      await expect(this.#sendButton).toBeVisible();
    });
  }
}
