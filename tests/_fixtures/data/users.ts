/**
 * Пользователи для теста.
 * newUser — только email и пароль, запрос на сайт не уходит.
 * registeredUser и registeredUsers регистрируются через API до шагов теста
 * и приносят id, token и storageState с cookie x-token.
 */
import { test as base, request as apiRequest, type APIRequestContext } from '@playwright/test';
import { UserBuilder } from '../../../src/common/testData/builder/UserBuilder';
import { SignUpApi } from '../../../src/api/SignUpApi';

/** Данные, которыми заполняется форма. Учётки на сайте ещё нет. */
type User = {
  email: string;
  password: string;
  repeatPassword: string;
};

/** Cookie и localStorage, которые Playwright умеет подставить в новое окно. */
type StorageState = Awaited<ReturnType<APIRequestContext['storageState']>>;

/** Пользователь после успешной регистрации: данные формы плюс ответ API и cookie. */
export type RegisteredUser = User & {
  id: number;
  token: string;
  storageState: StorageState;
};

export const test = base.extend<{
  newUser: User,
  registeredUser: RegisteredUser,
  registeredUsers: RegisteredUser[],
  usersNumber: number,
}>({
  /**
   * Сколько пользователей создать в registeredUsers.
   * option: true позволяет переопределить число в одном файле: test.use({ usersNumber: 2 }).
   */
  usersNumber: [1, { option: true }],
  /** Случайные email и пароль. На сайт ничего не отправляется. */
  newUser: async ({}, use) => {
    await use(new UserBuilder().build());
  },
  /** Один зарегистрированный пользователь. Удобен для API-теста, которому не нужно окно. */
  registeredUser: async ({}, use) => {
    await use(await registerUser());
  },
  /** Список зарегистрированных пользователей длиной usersNumber. session открывает по окну на каждого. */
  registeredUsers: async ({ usersNumber }, use) => {
    const users = [];

    for (let i = 0; i < usersNumber; i++) {
      users.push(await registerUser());
    }

    await use(users);
  },
});

/**
 * Регистрирует пользователя через GraphQL и забирает cookie x-token.
 * API-контекст закрывается сразу: cookie остаётся в storageState, браузер здесь не открывается.
 */
async function registerUser(): Promise<RegisteredUser> {
  const user = new UserBuilder().build();
  const context = await apiRequest.newContext();

  try {
    const { body } = await new SignUpApi(context).signUp(user);
    const id = body.data?.signUp?.id;

    if (!id) {
      throw new Error(`User was not registered: ${JSON.stringify(body)}`);
    }

    const storageState = await context.storageState();
    const token = storageState.cookies.find((cookie) => cookie.name === 'x-token')?.value;

    if (!token) {
      throw new Error('x-token cookie was not set after sign up');
    }

    return { ...user, id, token, storageState };
  } finally {
    await context.dispose();
  }
}
