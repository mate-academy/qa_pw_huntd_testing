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
      await this.root.locator(`#${id}`).focus();
      await this.page.keyboard.press("ArrowDown");
    });
  }

  async selectOption(id, text) {
    await this.step(`Select "${text}" in the "${id}" filter`, async () => {
      await this.root.locator(`#${id}`).focus();
      await this.page.keyboard.press("ArrowDown");
      await this.options
        .filter({ hasText: new RegExp(`^${text}$`, "i") })
        .click();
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

  get salaryHandles() {
    return this.root.getByRole("slider");
  }

  get mapToggleLabel() {
    return this.root.locator('[class*="Toggle_switch"]');
  }

  get mapToggleInput() {
    return this.root.locator(
      '[class*="TimezoneFilterInput_mapToggle"] input[type="checkbox"]',
    );
  }

  get map() {
    return this.root.locator(
      '[class*="TimezoneInteractiveMap_timezoneMapContainer"]',
    );
  }

  get timezoneRange() {
    return this.root.getByText("[-12 Dateline] - [12 New Zealand]");
  }

  async searchAndSelect(id, searchText, optionText) {
    await this.step(
      `Type "${searchText}" and select "${optionText}" in the "${id}" filter`,
      async () => {
        const input = this.root.locator(`#${id}`);
        await expect(async () => {
          await this.control(id).click();
          await input.fill("");
          await input.pressSequentially(searchText, { delay: 50 });
          await this.options
            .filter({ hasText: new RegExp(`^${optionText}$`) })
            .click({ timeout: 10000 });
          await expect(this.chips.filter({ hasText: optionText })).toBeVisible({
            timeout: 3000,
          });
        }).toPass({ timeout: 45000 });
        await this.page.keyboard.press("Escape");
      },
    );
  }

  async typeInFilter(id, searchText) {
    await this.step(`Type "${searchText}" in the "${id}" filter`, async () => {
      await this.control(id).click();
      await this.root.locator(`#${id}`).pressSequentially(searchText, {
        delay: 50,
      });
    });
  }

  async assertOptionDisplayed(optionText) {
    await this.step(
      `Assert "${optionText}" is in the suggestions`,
      async () => {
        await expect(
          this.options.filter({ hasText: new RegExp(`^${optionText}$`) }),
        ).toBeVisible();
      },
    );
  }

  async removeChip(text) {
    await this.step(`Remove the "${text}" chip`, async () => {
      await this.chips
        .filter({ hasText: text })
        .locator(".select__multi-value__remove")
        .click();
    });
  }

  async assertNoChip(text) {
    await this.step(`Assert "${text}" chip is not displayed`, async () => {
      await expect(this.chips.filter({ hasText: text })).toHaveCount(0);
    });
  }

  async clickOption(text) {
    await this.step(`Click "${text}" option`, async () => {
      await this.options.filter({ hasText: new RegExp(`^${text}$`) }).click();
    });
  }

  async assertSaveButtonVisible() {
    await this.step(
      'Assert "Save filters & subscribe" button is visible',
      async () => {
        await expect(this.saveButton).toBeVisible();
      },
    );
  }

  async assertClearButtonVisible() {
    await this.step('Assert "Clear filters" button is visible', async () => {
      await expect(this.clearButton).toBeVisible();
    });
  }

  async salaryValues() {
    const text = await this.salaryRange.innerText();
    const [min, max] = text.match(/\d+/g).map(Number);
    return { text, min, max };
  }

  async moveSalaryHandle(index, key, times) {
    await this.step(
      `Press ${key} ${times} times on salary handle ${index + 1}`,
      async () => {
        const handle = this.salaryHandles.nth(index);
        await handle.focus();
        for (let i = 0; i < times; i++) {
          await handle.press(key);
        }
      },
    );
  }

  async clickMapToggle() {
    await this.step('Click the "Show map" toggle', async () => {
      await this.mapToggleLabel.click();
    });
  }

  async assertMapShown(shown) {
    await this.step(
      `Assert the map is ${shown ? "shown" : "hidden"}`,
      async () => {
        if (shown) {
          await expect(this.mapToggleInput).toBeChecked();
          await expect(this.map).toBeVisible();
        } else {
          await expect(this.mapToggleInput).not.toBeChecked();
          await expect(this.map).toBeHidden();
        }
      },
    );
  }

  async assertTimezoneRangeShown(shown) {
    await this.step(
      `Assert the timezone range is ${shown ? "shown" : "hidden"}`,
      async () => {
        if (shown) {
          await expect(this.timezoneRange).toBeVisible();
        } else {
          await expect(this.timezoneRange).toBeHidden();
        }
      },
    );
  }
}
