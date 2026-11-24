import { LABEL, mark, test } from '../../../_fixtures/index';
import {
  CYRILLIC_EMAIL,
  MALFORMED_EMAILS,
  WRONG_EMAILS,
} from '../../../../src/common/testData/registrationCases';
import { openAndSignIn } from '../../../../src/ui/actions/signIn';

const browserInvalidEmails = [...MALFORMED_EMAILS, CYRILLIC_EMAIL];

test.describe('Negative sign in', () => {
  test('Shows required errors when the form is empty', mark(LABEL.normalNegative), async ({
    signInPage,
  }) => {
    await openAndSignIn(signInPage, { email: '', password: '' });

    await signInPage.form.assertEmailRequired();
    await signInPage.form.assertPasswordRequired();
    await signInPage.assertOpened();
  });

  test('Shows email required when email is empty', mark(LABEL.minorNegative), async ({
    signInPage,
    registeredUser,
  }) => {
    await openAndSignIn(signInPage, { ...registeredUser, email: '' });

    await signInPage.form.assertEmailRequired();
    await signInPage.assertOpened();
  });

  test('Shows email required when email is blank', mark(LABEL.minorNegative), async ({
    signInPage,
    registeredUser,
  }) => {
    await openAndSignIn(signInPage, { ...registeredUser, email: '   ' });

    await signInPage.form.assertEmailRequired();
    await signInPage.assertOpened();
  });

  test('Shows password required when password is empty', mark(LABEL.minorNegative), async ({
    signInPage,
    registeredUser,
  }) => {
    await openAndSignIn(signInPage, { ...registeredUser, password: '' });

    await signInPage.form.assertPasswordRequired();
    await signInPage.assertOpened();
  });

  test('Shows an error when the password is blank', mark(LABEL.minorNegative), async ({
    signInPage,
    registeredUser,
  }) => {
    await openAndSignIn(signInPage, { ...registeredUser, password: '   ' });

    await signInPage.form.assertPasswordCannotBeEmpty();
    await signInPage.assertOpened();
  });

  for (const email of WRONG_EMAILS) {
    test(`Shows wrong email for ${email}`, mark(LABEL.minorNegative), async ({
      signInPage,
      registeredUser,
    }) => {
      await openAndSignIn(signInPage, { ...registeredUser, email });

      await signInPage.form.assertWrongEmail();
      await signInPage.assertOpened();
    });
  }

  for (const email of browserInvalidEmails) {
    test(`Does not submit ${email}`, mark(LABEL.minorNegative), async ({
      signInPage,
      registeredUser,
    }) => {
      await openAndSignIn(signInPage, { ...registeredUser, email });

      await signInPage.form.assertEmailInvalid();
      await signInPage.assertOpened();
    });
  }

  test('Shows an error when the password is wrong', mark(LABEL.criticalNegative), async ({
    signInPage,
    registeredUser,
  }) => {
    await openAndSignIn(signInPage, {
      ...registeredUser,
      password: `${registeredUser.password}a`,
    });

    await signInPage.form.assertWrongCredentials();
    await signInPage.assertOpened();
  });

  test('Shows an error when the email is unknown', mark(LABEL.criticalNegative), async ({
    signInPage,
    newUser,
  }) => {
    await openAndSignIn(signInPage, newUser);

    await signInPage.form.assertWrongCredentials();
    await signInPage.assertOpened();
  });
});
