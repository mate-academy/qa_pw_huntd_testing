import { LABEL, mark, test } from '../../../_fixtures/index';
import {
  MALFORMED_EMAILS,
  WRONG_EMAILS,
} from '../../../../src/common/testData/registrationCases';

const wrongEmails = [...WRONG_EMAILS, ...MALFORMED_EMAILS];

test.describe('Negative sign in API', () => {
  test('Returns required errors when the fields are empty', mark(LABEL.normalNegative), async ({
    signInApi,
  }) => {
    const { body } = await signInApi.signIn({ email: '', password: '' });

    signInApi.expectRejected(body, {
      email: 'REQUIRED',
      password: 'REQUIRED',
    });
  });

  test('Returns email required when email is empty', mark(LABEL.minorNegative), async ({
    signInApi,
    registeredUser,
  }) => {
    const { body } = await signInApi.signIn({ ...registeredUser, email: '' });

    signInApi.expectRejected(body, { email: 'REQUIRED' });
  });

  test('Returns email required when email is blank', mark(LABEL.minorNegative), async ({
    signInApi,
    registeredUser,
  }) => {
    const { body } = await signInApi.signIn({ ...registeredUser, email: '   ' });

    signInApi.expectRejected(body, { email: 'REQUIRED' });
  });

  test('Returns password required when password is empty', mark(LABEL.minorNegative), async ({
    signInApi,
    registeredUser,
  }) => {
    const { body } = await signInApi.signIn({ ...registeredUser, password: '' });

    signInApi.expectRejected(body, { password: 'REQUIRED' });
  });

  test('Returns password required when the password is blank', mark(LABEL.minorNegative), async ({
    signInApi,
    registeredUser,
  }) => {
    const { body } = await signInApi.signIn({ ...registeredUser, password: '   ' });

    signInApi.expectRejected(body, { password: 'REQUIRED' });
  });

  for (const email of wrongEmails) {
    test(`Returns wrong email for ${email}`, mark(LABEL.minorNegative), async ({
      signInApi,
      registeredUser,
    }) => {
      const { body } = await signInApi.signIn({ ...registeredUser, email });

      signInApi.expectRejected(body, { email: 'WRONG_EMAIL' });
    });
  }

  test('Returns invalid credentials for a wrong password', mark(LABEL.criticalNegative), async ({
    signInApi,
    registeredUser,
  }) => {
    const { body } = await signInApi.signIn({
      ...registeredUser,
      password: `${registeredUser.password}a`,
    });

    signInApi.expectInvalidCredentials(body);
  });

  test('Returns invalid credentials for an unknown email', mark(LABEL.criticalNegative), async ({
    signInApi,
    newUser,
  }) => {
    const { body } = await signInApi.signIn(newUser);

    signInApi.expectInvalidCredentials(body);
  });
});
