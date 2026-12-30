import { expect } from "@playwright/test";
import { testStep } from "../../common/helpers/pw";
import { camelCaseToPhrase } from "../../common/helpers/stringHelpers";

export class BaseComponent {
  constructor(page, root, userId = 0) {
    this.page = page;
    this.root = root;
    this.userId = userId;
    this.children = [];
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  addChild(component) {
    this.children.push(component);
    return component;
  }

  _componentName() {
    return camelCaseToPhrase(
      this.constructor.name.replace("Component", ""),
    ).trim();
  }

  async assertVisible() {
    await this.step(`Assert ${this._componentName()} is visible`, async () => {
      await expect(
        this.root,
        `${this._componentName()} is visible`,
      ).toBeVisible();
      await this.assertOwnElementsVisible();
      for (const child of this.children) {
        await child.assertVisible();
      }
    });
  }

  async assertOwnElementsVisible() {}

  async assertElementVisible(locator, description) {
    await this.step(`Assert ${description} is visible`, async () => {
      await expect(locator).toBeVisible();
    });
  }
}
