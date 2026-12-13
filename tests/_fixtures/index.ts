import { mergeTests } from '@playwright/test';
import { test as reportingTest } from './base/reporting';
import { test as usersTest } from './data/users';
import { test as pagesTest } from './pages/pages';
import { test as sessionTest } from './session/session';

export const test = mergeTests(
  reportingTest,
  usersTest,
  pagesTest,
  sessionTest,
);

export { expect } from '@playwright/test';

export { SEVERITY, TAG, LABEL, mark } from './labels';
