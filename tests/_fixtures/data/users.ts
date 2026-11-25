/**
 * Пользователи для теста.
 * newUser — только email и пароль, запрос на сайт не уходит.
 * Остальные фикстуры просят AccountFactory собрать аккаунт нужного вида.
 * На объект попадают те значения, которые фабрика отправила на сайт.
 *
 * Окно берёт готовый список accounts. Какие виды создать, задаёт тест:
 * test.use({ users: ['draft'] })
 * test.use({ users: ['candidate', 'recruiter'] })
 * Без настройки список — один registered.
 *
 * Именованная фикстура (candidateUser, recruiterUser) создаёт свой аккаунт и браузер не открывает.
 * Её не комбинируют с session: иначе на сайте окажутся два разных пользователя.
 */
import { test as base } from '@playwright/test';
import { UserBuilder } from '../../../src/common/testData/builder/UserBuilder';
import { AccountFactory } from '../../../src/api/actions/AccountFactory';
import {
  type AccountUser,
  type CandidateUser,
  type DraftUser,
  type RecruiterUser,
  type RegisteredUser,
  type User,
  type UserKind,
} from './userTypes';

const accountsFactory = new AccountFactory();

export const test = base.extend<{
  newUser: User,
  registeredUser: RegisteredUser,
  candidateUser: CandidateUser,
  draftUser: DraftUser,
  recruiterUser: RecruiterUser,
  accounts: AccountUser[],
  users: UserKind[],
}>({
  /**
   * Какие аккаунты создать для session, по порядку окон.
   * test.use({ users: ['draft', 'recruiter'] })
   */
  users: [['registered'], { option: true }],
  /** Случайные email и пароль. На сайт ничего не отправляется. */
  newUser: async ({}, use) => {
    await use(new UserBuilder().build());
  },
  /** Один зарегистрированный пользователь без профиля. Окно не открывается. */
  registeredUser: async ({}, use) => {
    await use(await accountsFactory.create('registered'));
  },
  /** Кандидат с должностью, ролью и скиллами. Окно не открывается. */
  candidateUser: async ({}, use) => {
    await use(await accountsFactory.create('candidate'));
  },
  /** Кандидат со статусом DRAFT. Окно не открывается. */
  draftUser: async ({}, use) => {
    await use(await accountsFactory.create('draft'));
  },
  /** Рекрутер с ролью и компанией. Окно не открывается. */
  recruiterUser: async ({}, use) => {
    await use(await accountsFactory.create('recruiter'));
  },
  /** Список для session. Длина и виды берутся из users. */
  accounts: async ({ users }, use) => {
    if (users.length === 0) {
      throw new Error('users must list at least one account');
    }

    const accounts = [];

    for (const kind of users) {
      accounts.push(await accountsFactory.create(kind));
    }

    await use(accounts);
  },
});
