/**
 * Signed-in windows.
 * The built-in page fixture does not have a user's cookie, so here
 * opens its own context with storageState after registration.
 * browser.newContext takes use from the project: baseURL, viewport and other
 * context settings. Only storageState is passed to newContext.
 *
 * The session does not know the list of pages. The window class lies in UserSession.js:
 * the test takes the page through session.at(PageClass).
 * Which account is in the window, decides the list of users:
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
  // First window from sessions. For a test that needs one signed-in user.
  session: async ({ sessions }, use) => {
    await use(sessions[0]);
  },
  // For each account in accounts, by window.
  // The account kind is set by the list of users in the test.
  // Windows are closed after the test, including if the test failed.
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
