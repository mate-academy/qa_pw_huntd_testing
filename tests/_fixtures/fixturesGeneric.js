import { test as base } from "@playwright/test";
import * as allure from "allure-js-commons";
import { parseTestTreeHierarchy } from "../../src/common/helpers/allureHelpers";
import { getPriority } from "../../src/common/helpers/priority";
import { Logger } from "../../src/common/logger/Logger";

export const test = base.extend({
  logger: async ({}, use) => {
    await use(new Logger("info"));
  },

  addAllureTestHierarchy: [
    async ({ logger }, use, testInfo) => {
      const [parentSuite, suite, subSuite] = parseTestTreeHierarchy(
        testInfo.file,
        logger,
      );

      await allure.parentSuite(parentSuite);
      await allure.suite(suite);
      if (subSuite) {
        await allure.subSuite(subSuite);
      }

      const priority = getPriority(testInfo.title);
      await allure.label("priority", priority);
      await allure.tag(`Priority: ${priority}`);

      await use();
    },
    { scope: "test", auto: true },
  ],
});
