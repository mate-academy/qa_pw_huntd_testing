/**
 * Служебные фикстуры отчёта. Тест их не запрашивает:
 * auto: true запускает infoTestLog и addAllureTestHierarchy для каждого теста.
 * logger создаётся один раз на воркер и переиспользуется этими двумя фикстурами.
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
  /** Один логгер на воркер. Уровень берётся из LOG_LEVEL. */
  logger: [
    async ({}, use) => {
      await use(new Logger(process.env.LOG_LEVEL));
    },
    { scope: 'worker' },
  ],
  /** Пишет путь спеки в лог перед тестом и после него. */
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
  /**
   * Раскладывает спеку по дереву Allure.
   * tests/ui/profile/recruiter/companyDetails.spec.js становится Ui / Profile / Recruiter.
   */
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
