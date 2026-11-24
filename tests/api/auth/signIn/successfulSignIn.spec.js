import { LABEL, mark, test } from '../../../_fixtures/index';

test('User can successfully sign in with email and password', mark(LABEL.smoke), async ({
  signInApi,
  registeredUser,
}) => {
  const response = await signInApi.signIn(registeredUser);

  signInApi.expectSignedIn(response, registeredUser);
  await signInApi.expectSessionToken();
});
