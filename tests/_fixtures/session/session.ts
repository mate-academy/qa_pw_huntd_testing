/**
 * Залогиненные окна.
 * Встроенная фикстура page cookie пользователя не имеет, поэтому здесь
 * открывается свой контекст со storageState после регистрации.
 * browser.newContext не наследует use проекта: viewport, baseURL и остальные
 * настройки браузера копирует contextOptions.
 *
 * Сессия не знает список страниц. Класс окна лежит в UserSession.js:
 * тест берёт страницу через session.at(PageClass).
 * Какой аккаунт сидит в окне, решает список users: registered, candidate, draft, recruiter.
 */
import { test as base, type TestInfo } from '@playwright/test';
import { type AccountUser } from '../data/userTypes';
import { Session } from './UserSession';

/**
 * Поля project.use, которые принимает browser.newContext.
 * trace, скриншоты и таймауты относятся к раннеру, в контекст их передать нельзя.
 */
const CONTEXT_OPTION_KEYS = [
  'viewport',
  'userAgent',
  'deviceScaleFactor',
  'isMobile',
  'hasTouch',
  'locale',
  'timezoneId',
  'baseURL',
  'colorScheme',
  'extraHTTPHeaders',
] as const;

export const test = base.extend<{
  session: Session,
  sessions: Session[],
  accounts: AccountUser[],
}>({
  /** Первое окно из sessions. Для теста, которому нужен один залогиненный пользователь. */
  session: async ({ sessions }, use) => {
    await use(sessions[0]);
  },
  /**
   * По окну на каждый аккаунт из accounts.
   * Вид аккаунта задаётся списком users в тесте.
   * Окна закрываются после теста, в том числе если тест упал.
   */
  sessions: async ({ browser, accounts }, use, testInfo) => {
    const contexts = [];

    try {
      const sessions = [];

      for (let i = 0; i < accounts.length; i++) {
        const user = accounts[i];
        const context = await browser.newContext({
          ...contextOptions(testInfo),
          storageState: user.storageState,
        });
        const page = await context.newPage();
        
        // Один пользователь не нумеруется: шаг остаётся «Open page».
        // Двое и больше различаются в отчёте как User 1, User 2.
        const userId = accounts.length > 1 ? i + 1 : 0;

        contexts.push(context);
        sessions.push(new Session(user, page, userId));
      }

      await use(sessions);
    } finally {
      for (const context of contexts) {
        await context.close();
      }
    }
  },
});

/**
 * Настройки браузера текущего проекта для newContext.
 * testInfo.project.use — это use из playwright.config.js для проекта, который сейчас идёт,
 * например Desktop Chrome. Берутся только ключи из CONTEXT_OPTION_KEYS.
 */
function contextOptions(testInfo: TestInfo) {
  const projectUse = testInfo.project.use;
  const options: Record<string, unknown> = {};

  for (const key of CONTEXT_OPTION_KEYS) {
    if (projectUse[key] !== undefined) {
      options[key] = projectUse[key];
    }
  }

  return options;
}
