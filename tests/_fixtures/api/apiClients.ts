/**
 * GraphQL clients on the built-in request fixture.
 * request lives apart from the browser and does not see session cookies.
 * Precondition sign-up happens in users.ts with its own API context, not with these clients.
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
  // signUp mutation. The response cookie stays in this test's request. 
  signUpApi: async ({ request }, use) => {
    await use(new SignUpApi(request));
  },
  // signIn mutation.
  signInApi: async ({ request }, use) => {
    await use(new SignInApi(request));
  },
  // updateCandidateProfile mutation. It uses the signUpApi cookie on the same request. 
  candidateProfileApi: async ({ request }, use) => {
    await use(new CandidateProfileApi(request));
  },
  // updateRecruiterProfile mutation. It uses the signUpApi cookie on the same request.
  recruiterProfileApi: async ({ request }, use) => {
    await use(new RecruiterProfileApi(request));
  },
});

