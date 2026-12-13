import { test as base } from '@playwright/test';
import { type AccountUser } from '../data/userTypes';
import { Session } from './UserSession';

export const test = base.extend<{
  session: Session,
  sessions: Session[],
  accounts: AccountUser[],
}>({
  session: async ({ sessions }, use) => {
    await use(sessions[0]);
  },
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
