/**
 * Клиенты GraphQL на встроенной фикстуре request.
 * request живёт отдельно от браузера и cookie сессии не видит.
 * Регистрация для предусловия делается в users.ts своим API-контекстом, не этими клиентами.
 */
import { test as base } from '@playwright/test';
import { SignUpApi } from '../../../src/api/SignUpApi';
import { SignInApi } from '../../../src/api/SignInApi';
import { CandidateProfileApi } from '../../../src/api/CandidateProfileApi';
import { RecruiterProfileApi } from '../../../src/api/RecruiterProfileApi';

export const test = base.extend<{
  signUpApi: SignUpApi,
  signInApi: SignInApi,
  candidateProfileApi: CandidateProfileApi,
  recruiterProfileApi: RecruiterProfileApi,
}>({
  /** Мутация signUp. Cookie ответа остаётся в request этого теста. */
  signUpApi: async ({ request }, use) => {
    await use(new SignUpApi(request));
  },
  /** Мутация signIn. */
  signInApi: async ({ request }, use) => {
    await use(new SignInApi(request));
  },
  /** Мутация updateCandidateProfile. Cookie signUpApi на этом же request. */
  candidateProfileApi: async ({ request }, use) => {
    await use(new CandidateProfileApi(request));
  },
  /** Мутация updateRecruiterProfile. Cookie signUpApi на этом же request. */
  recruiterProfileApi: async ({ request }, use) => {
    await use(new RecruiterProfileApi(request));
  },
});
