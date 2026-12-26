import { expect } from "@playwright/test";
import { BaseComponent } from "../BaseComponent";

export class CandidateFiltersComponent extends BaseComponent {
  constructor(page, userId = 0) {
    super(
      page,
      page.locator('form[class*="Filters_form"]').filter({ visible: true }),
      userId,
    );
  }

  control(id) {
    return this.root.locator(`.select__control:has(#${id})`);
  }

  get options() {
    return this.page.locator(".select__option");
  }

  get chips() {
    return this.root.locator(".select__multi-value");
  }

  get saveButton() {
    return this.page.getByRole("button", { name: "Save filters & subscribe" });
  }

  get clearButton() {
    return this.page.getByRole("button", { name: "Clear filters" });
  }

  get salaryRange() {
    return this.root.locator('[class*="Filters_sliderValuesArea"]').first();
  }

  switcher(name) {
    return this.root.getByRole("button", { name, exact: true });
  }

  get moreEngineersText() {
    return this.page.getByText("Looking for more engineers matching filters?");
  }

  get notifyButton() {
    return this.page.getByRole("button", { name: "Notify me by email" });
  }

  async openSelect(id) {
    await this.step(`Open the "${id}" filter`, async () => {
      await this.control(id).click();
    });
  }

  async selectOption(id, text) {
    await this.step(`Select "${text}" in the "${id}" filter`, async () => {
      await this.control(id).click();
      await this.options.filter({ hasText: new RegExp(`^${text}$`) }).click();
      await this.page.keyboard.press("Escape");
    });
  }

  async clickClear() {
    await this.step('Click "Clear filters" button', async () => {
      await this.clearButton.click();
    });
  }

  async clickSwitcher(name) {
    await this.step(`Click "${name}" switch`, async () => {
      await this.switcher(name).click();
    });
  }

  async assertOptionsDisplayed(optionTexts) {
    await this.step("Assert filter options are displayed", async () => {
      await expect(this.options.first()).toBeVisible();
      const actual = (await this.options.allInnerTexts()).map((t) =>
        t.trim().toLowerCase(),
      );
      const expected = optionTexts.map((t) => t.toLowerCase());
      expect(actual).toEqual(expect.arrayContaining(expected));
    });
  }

  async assertChip(text) {
    await this.step(`Assert "${text}" chip is displayed`, async () => {
      const chip = this.chips.filter({ hasText: text });
      await expect(chip).toBeVisible();
      await expect(chip.locator(".select__multi-value__remove")).toBeVisible();
    });
  }

  async assertFilterActionsVisible() {
    await this.step("Assert filter actions are displayed", async () => {
      await expect(this.saveButton).toBeVisible();
      await expect(this.clearButton).toBeVisible();
      await expect(this.moreEngineersText).toBeVisible();
      await expect(this.notifyButton).toBeVisible();
    });
  }

  async assertFilterActionsHidden() {
    await this.step("Assert filter actions are not displayed", async () => {
      await expect(this.saveButton).toBeHidden();
      await expect(this.clearButton).toBeHidden();
      await expect(this.moreEngineersText).toBeHidden();
    });
  }

  async assertPlaceholder(text) {
    await this.step(`Assert "${text}" placeholder is displayed`, async () => {
      await expect(this.root.getByText(text, { exact: true })).toBeVisible();
    });
  }

  async assertSwitchActive(name) {
    await this.step(`Assert "${name}" switch is active`, async () => {
      await expect(this.switcher(name)).toHaveClass(/is-active/);
    });
  }

  async assertSalaryRange(text) {
    await this.step(`Assert salary range is "${text}"`, async () => {
      await expect(this.salaryRange).toHaveText(text);
    });
  }
}
