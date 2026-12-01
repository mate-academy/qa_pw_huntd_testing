import { test as base, expect } from '@playwright/test';
import { HomePage } from '../../src/ui/pages/HomePage.js';
import { SignInPage } from '../../src/ui/pages/SignInPage.js';
import { SignUpPage } from '../../src/ui/pages/SignUpPage.js';
import { ForgotPasswordPage } from '../../src/ui/pages/ForgotPasswordPage.js';
import { CandidatesPage } from '../../src/ui/pages/CandidatesPage.js';
import { JobsPage } from '../../src/ui/pages/JobsPage.js';
import { UserFactory } from '../../src/common/testData/UserFactory.js';

export const test = base.extend({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },

  signInPage: async ({ page }, use) => {
    await use(new SignInPage(page));
  },

  signUpPage: async ({ page }, use) => {
    await use(new SignUpPage(page));
  },

  forgotPasswordPage: async ({ page }, use) => {
    await use(new ForgotPasswordPage(page));
  },

  candidatesPage: async ({ page }, use) => {
    await use(new CandidatesPage(page));
  },

  jobsPage: async ({ page }, use) => {
    await use(new JobsPage(page));
  },

  // eslint-disable-next-line no-empty-pattern
  userData: async ({}, use) => {
    await use(UserFactory.createUser());
  },
});

export { expect };
