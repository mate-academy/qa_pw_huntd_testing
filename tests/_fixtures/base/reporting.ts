/**
 * Reporting fixtures. Tests do not request them:
 * auto: true runs infoTestLog and addAllureTestHierarchy for every test.
 * logger is created once per worker and shared by these two fixtures.
 */
import { test as base } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { Logger } from '../../../src/common/logger/Logger';
import { parseTestTreeHierarchy } from '../../../src/common/helpers/allureHelpers';

export const test = base.extend<
  {
    infoTestLog: string,
    addAllureTestHierarchy: string,
  },
  {
    logger: Logger,
  }
>({
  logger: [
    async ({}, use) => {
      await use(new Logger(process.env.LOG_LEVEL));
    },
    { scope: 'worker' },
  ],
  infoTestLog: [
    async ({ logger }, use, testInfo) => {
      const normalizedFile = testInfo.file.replace(/\\/g, '/');
      const marker = '/tests/';
      const fileName = normalizedFile.substring(normalizedFile.indexOf(marker) + marker.length);

      logger.info(`Test started: ${fileName}`);
      await use('infoTestLog');
      logger.info(`Test completed: ${fileName}`);
    },
    { auto: true },
  ],
  addAllureTestHierarchy: [
    async ({ logger }, use, testInfo) => {
      const [parentSuite, suite, subSuite] = parseTestTreeHierarchy(testInfo.file, logger);

      if (parentSuite) {
        await allure.parentSuite(parentSuite);
      }

      if (suite) {
        await allure.suite(suite);
      }

      if (subSuite) {
        await allure.subSuite(subSuite);
      }

      await use('addAllureTestHierarchy');
    },
    { auto: true },
  ],
});
