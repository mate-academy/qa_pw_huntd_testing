import { request as apiRequest } from '@playwright/test';

export async function withStorage(storageState, run) {
  const context = await apiRequest.newContext({ storageState });

  try {
    return await run(context);
  } finally {
    await context.dispose();
  }
}
