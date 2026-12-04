import { LABEL, mark, test } from '../../../_fixtures/index';

test('User can successfully register with email and password', mark(LABEL.smoke), async ({
  signUpApi,
  newUser,
}) => {
  const response = await signUpApi.signUp(newUser);

  signUpApi.assertSignedUp(response, newUser);
  await signUpApi.assertSessionToken();
});
