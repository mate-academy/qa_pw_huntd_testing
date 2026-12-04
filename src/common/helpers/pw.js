import { test } from '@playwright/test';

export async function testStep(title, stepToRun, userId) {
  const stepTitle = userId ? `User ${userId}: ${title}` : title;

  return await test.step(stepTitle, stepToRun);
}

export { expect } from '@playwright/test';
