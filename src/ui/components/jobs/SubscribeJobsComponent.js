import { expect } from "@playwright/test";
import { BaseComponent } from "../BaseComponent";

export class SubscribeJobsComponent extends BaseComponent {
  constructor(page, userId = 0) {
    super(
      page,
      page.locator("form").filter({ has: page.locator('input[name="email"]') }),
      userId,
    );
  }

  get emailInput() {
    return this.root.locator('input[name="email"]');
  }

  get submitButton() {
    return this.root.locator('button[type="submit"]');
  }

  get salarySlider() {
    return this.root.locator('[role="slider"]').first();
  }

  async fillEmail(email) {
    await this.step('Fill "Email" field', async () => {
      await this.emailInput.fill(email);
    });
  }

  async selectFirstOption(placeholder) {
    await this.step(`Select a value in "${placeholder}" field`, async () => {
      const control = this.root.getByText(placeholder, { exact: true });
      await control.evaluate((el) => el.scrollIntoView({ block: "center" }));
      await control.click();
      await this.page.locator('[class*="select__option"]').first().click();
      await this.page.keyboard.press("Escape");
    });
  }

  async selectRole() {
    await this.selectFirstOption("Desired roles");
  }

  async selectExperience() {
    await this.selectFirstOption("Your experience");
  }

  async moveSalarySlider() {
    await this.step('Set the "Desired annual salary" slider', async () => {
      await this.salarySlider.focus();
      await this.page.keyboard.press("ArrowRight");
      await this.page.keyboard.press("ArrowRight");
    });
  }

  async submit() {
    await this.step('Click "Receive jobs" button', async () => {
      await this.submitButton.click();
    });
  }

  async assertErrorVisible(text) {
    await this.step(`Assert subscribe error is: "${text}"`, async () => {
      await expect(this.root.getByText(text, { exact: true })).toBeVisible();
    });
  }

  async assertSubscribed() {
    await this.step(
      "Assert subscription notification is displayed",
      async () => {
        await expect(this.page.getByText("Subscription created")).toBeVisible();
        await expect(
          this.page.getByText("We will notify you by email about new jobs"),
        ).toBeVisible();
      },
    );
  }
}
