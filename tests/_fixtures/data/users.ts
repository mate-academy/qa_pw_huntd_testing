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
  users: [['registered'], { option: true }],
  candidateProfile: [{}, { option: true }],
  newUser: async ({}, use) => {
    await use(new UserBuilder().build());
  },
  registeredUser: async ({}, use) => {
    await use(await AccountFactory.create('registered'));
  },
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
