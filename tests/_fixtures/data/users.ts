/**
 * Пользователи для теста.
 * newUser — только email и пароль, запрос на сайт не уходит.
 * accounts просит AccountFactory собрать аккаунты для session.
 * На объект попадают те значения, которые фабрика отправила на сайт.
 *
 * Окно берёт готовый список accounts. Какие виды создать, задаёт тест:
 * test.use({ users: ['candidateDraft'] })
 * test.use({ users: ['candidate', 'recruiterDraft'] })
 * test.use({ users: ['candidate'], candidateProfile: { without: ['experience'] } })
 * test.use({ users: ['candidateRecruiter'] })
 * Без настройки список — один registered. Полный candidate заполняет все шаги.
 * candidateProfile читает только candidate. Черновик кандидата, рекрутер и обе роли собираются своими методами.
 *
 * registeredUser нужен тестам входа: им нужен пароль, а окно этого аккаунта открывать нельзя.
 * Залогиненное окно берётся только из session.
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
  /**
   * Какие аккаунты создать для session, по порядку окон.
   * test.use({ users: ['candidateDraft', 'recruiter'] })
   */
  users: [['registered'], { option: true }],
  /**
   * Какие шаги кандидата оставить, пропустить или заменить.
   * test.use({ candidateProfile: { without: ['bio'] } })
   */
  candidateProfile: [{}, { option: true }],
  
  /** Случайные email и пароль. На сайт ничего не отправляется. */
  newUser: async ({}, use) => {
    await use(new UserBuilder().build());
  },
  /** Один зарегистрированный пользователь без профиля. Окно не открывается. */
  registeredUser: async ({}, use) => {
    await use(await AccountFactory.create('registered'));
  },
  /** Список для session. Длина и виды берутся из users. */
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
