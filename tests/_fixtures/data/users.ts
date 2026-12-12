/**
 * Test users.
 * newUser is only an email and a password, nothing is sent to the site.
 * accounts asks AccountFactory to create the accounts for session.
 * Each account object keeps the values the factory sent to the site.
 *
 * The test sets which kinds to create:
 * test.use({ users: ['candidateDraft'] })
 * test.use({ users: ['candidate', 'recruiterDraft'] })
 * test.use({ users: ['candidate'], candidateProfile: { without: ['experience'] } })
 * test.use({ users: ['candidateRecruiter'] })
 * The default list is one registered user. candidateProfile applies to the candidate kind only.
 *
 * registeredUser is for sign-in tests: they need the password but must not open a signed-in window.
 */
import { test as base } from '@playwright/test';
import { UserBuilder } from '../../../src/common/testData/builder/UserBuilder';
import { AccountFactory } from '../../../src/api/accounts/AccountFactory';
import {
  type AccountUser,
  type CandidateProfileOptions,
  type RegisteredUser,
  type User,
  type UserKind,
} from './userTypes';

export const test = base.extend<{
  newUser: User,
  registeredUser: RegisteredUser,
  accounts: AccountUser[],
  users: UserKind[],
  candidateProfile: CandidateProfileOptions,
}>({
  // Account kinds for session.
  users: [['registered'], { option: true }],
  // Candidate steps to keep, skip or override: { without: ['bio'] }.
  candidateProfile: [{}, { option: true }],
  // Random email and password. Nothing is sent to the site.
  newUser: async ({}, use) => {
    await use(new UserBuilder().build());
  },
  // One registered user without a profile. The window is not opened.
  registeredUser: async ({}, use) => {
    await use(await AccountFactory.create('registered'));
  },
  // List for session. Length and kinds come from users.
  accounts: async ({ users, candidateProfile }, use) => {
    if (users.length === 0) {
      throw new Error('users must list at least one account');
    }

    const accounts = await Promise.all(
      users.map((kind) => AccountFactory.create(kind, optionsFor(kind, candidateProfile))),
    );

    await use(accounts);
  },
});

function optionsFor(kind, candidateProfile) {
  if (kind === 'candidate') {
    return candidateProfile;
  }

  return {};
}
