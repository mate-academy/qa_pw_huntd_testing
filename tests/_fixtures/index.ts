/**
 * Общая точка входа для тестов:
 * import { test, expect, LABEL, mark } from '.../_fixtures'.
 *
 * test собирает фикстуры из нескольких файлов. Playwright создаёт фикстуру
 * только если тест её запросил, кроме reporting: те фикстуры запускаются сами.
 * - reporting — лог старта и конца теста, иерархия Allure по папкам спеки
 * - users — данные пользователя и регистрация через API.
 *   Список users задаёт, до какого шага довести каждый аккаунт
 * - pages — page object на встроенной фикстуре page, без cookie
 * - apiClients — клиенты GraphQL на встроенной фикстуре request
 * - session — отдельное окно с cookie аккаунта из списка users.
 *   Страницу тест берёт сам: session.at(RecruiterProfilePage)
 *
 * labels.ts фикстурой не является. mark и LABEL лежат здесь, чтобы тест
 * импортировал фикстуры и метки отчёта из одного места.
 */
import { mergeTests } from '@playwright/test';
import { test as reportingTest } from './base/reporting';
import { test as usersTest } from './data/users';
import { test as pagesTest } from './pages/pages';
import { test as apiClientsTest } from './api/apiClients';
import { test as sessionTest } from './session/session';

export const test = mergeTests(
  reportingTest,
  usersTest,
  pagesTest,
  apiClientsTest,
  sessionTest,
);

export { expect } from '@playwright/test';

export { SEVERITY, TAG, LABEL, mark } from './labels';
