import { request as apiRequest } from '@playwright/test';

// API context with a user's cookie. Closed after run.
export async function withStorage(storageState, run) {
  const context = await apiRequest.newContext({ storageState });

  try {
    return await run(context);
  } finally {
    await context.dispose();
  }
}
