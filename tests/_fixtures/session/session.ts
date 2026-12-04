/**
 * Залогиненные окна.
 * Встроенная фикстура page cookie пользователя не имеет, поэтому здесь
 * открывается свой контекст со storageState после регистрации.
 * browser.newContext сам берёт use проекта: baseURL, viewport и остальные
 * настройки контекста. В newContext передаётся только storageState.
 *
 * Сессия не знает список страниц. Класс окна лежит в UserSession.js:
 * тест берёт страницу через session.at(PageClass).
 * Какой аккаунт сидит в окне, решает список users:
 * registered, candidate, candidateDraft, recruiterDraft, recruiter, candidateRecruiter.
 */
import { test as base } from '@playwright/test';
import { type AccountUser } from '../data/userTypes';
import { Session } from './UserSession';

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
  sessions: async ({ browser, accounts }, use) => {
    const contexts = [];

    try {
      const sessions = await Promise.all(accounts.map(async (user, index) => {
        const context = await browser.newContext({
          storageState: user.storageState,
        });
        contexts.push(context);
        const page = await context.newPage();
        const userId = accounts.length > 1 ? index + 1 : undefined;

        return new Session(user, page, userId);
      }));

      await use(sessions);
    } finally {
      await Promise.all(contexts.map((context) => context.close()));
    }
  },
});
