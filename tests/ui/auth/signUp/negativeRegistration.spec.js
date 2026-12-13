import { LABEL, mark, test } from '../../../_fixtures/index';
import { openAndSignUp } from '../../../../src/ui/actions/signUp';
import {
  CYRILLIC_EMAIL,
  INVALID_PASSWORDS,
  MALFORMED_EMAILS,
  VALID_PASSWORDS,
  WRONG_EMAILS,
} from '../../../../src/common/testData/registrationCases';

const browserInvalidEmails = [...MALFORMED_EMAILS, CYRILLIC_EMAIL];

test.describe('Negative registration', () => {
  test('Shows all required errors when the form is empty', mark(LABEL.normalNegative), async ({
    signUpPage,
  }) => {
    await openAndSignUp(signUpPage, { email: '', password: '', repeatPassword: '' });

    await signUpPage.form.assertEmailRequired();
    await signUpPage.form.assertPasswordRequired();
    await signUpPage.form.assertRepeatPasswordRequired();
    await signUpPage.assertOpened();
  });

  test('Shows email required when email is empty', mark(LABEL.minorNegative), async ({
    signUpPage,
    newUser,
  }) => {
    await openAndSignUp(signUpPage, { ...newUser, email: '' });

    await signUpPage.form.assertEmailRequired();
    await signUpPage.assertOpened();
  });

  test('Shows email required when email is blank', mark(LABEL.minorNegative), async ({
    signUpPage,
    newUser,
  }) => {
    await openAndSignUp(signUpPage, { ...newUser, email: '   ' });

    await signUpPage.form.assertEmailRequired();
    await signUpPage.assertOpened();
  });

  test('Shows password errors when password and repeat are empty', mark(LABEL.minorNegative), async ({
    signUpPage,
    newUser,
  }) => {
    await openAndSignUp(signUpPage, { ...newUser, password: '', repeatPassword: '' });

    await signUpPage.form.assertPasswordRequired();
    await signUpPage.form.assertRepeatPasswordRequired();
    await signUpPage.assertOpened();
  });

  test('Shows repeat password required when repeat is empty', mark(LABEL.minorNegative), async ({
    signUpPage,
    newUser,
  }) => {
    await openAndSignUp(signUpPage, { ...newUser, repeatPassword: '' });

    await signUpPage.form.assertRepeatPasswordRequired();
    await signUpPage.assertOpened();
  });

  test('Shows password required and mismatch when repeat is filled alone', mark(LABEL.normalNegative), async ({
    signUpPage,
    newUser,
  }) => {
    await openAndSignUp(signUpPage, {
      ...newUser,
      password: '',
      repeatPassword: newUser.password,
    });

    await signUpPage.form.assertPasswordRequired();
    await signUpPage.form.assertPasswordsDoNotMatch();
    await signUpPage.assertOpened();
  });

  for (const email of WRONG_EMAILS) {
    test(`Shows wrong email for ${email}`, mark(LABEL.minorNegative), async ({
      signUpPage,
      newUser,
    }) => {
      await openAndSignUp(signUpPage, { ...newUser, email });

      await signUpPage.form.assertWrongEmail();
      await signUpPage.assertOpened();
    });
  }

  for (const email of browserInvalidEmails) {
    test(`Does not submit ${email}`, mark(LABEL.minorNegative), async ({
      signUpPage,
      newUser,
    }) => {
      await openAndSignUp(signUpPage, { ...newUser, email });

      await signUpPage.form.assertEmailInvalid();
      await signUpPage.assertOpened();
    });
  }

  test('Shows an error when passwords do not match', mark(LABEL.criticalNegative), async ({
    signUpPage,
    newUser,
  }) => {
    await openAndSignUp(signUpPage, {
      ...newUser,
      repeatPassword: `${newUser.password}a`,
    });

    await signUpPage.form.assertPasswordsDoNotMatch();
    await signUpPage.assertOpened();
  });

  test('Shows an error when the password is blank', mark(LABEL.minorNegative), async ({
    signUpPage,
    newUser,
  }) => {
    await openAndSignUp(signUpPage, {
      ...newUser,
      password: '        ',
      repeatPassword: '        ',
    });

    await signUpPage.form.assertPasswordsCannotBeEmpty();
    await signUpPage.assertOpened();
  });

  test('Shows an error when the email is already taken', mark(LABEL.criticalNegative), async ({
    signUpPage,
    chooseProfilePage,
    page,
    newUser,
  }) => {
    await openAndSignUp(signUpPage, newUser);
    await chooseProfilePage.assertOpened();

    await page.context().clearCookies();
    await page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });

    await openAndSignUp(signUpPage, newUser);
    await signUpPage.form.assertEmailAlreadyTaken();
    await signUpPage.assertOpened();
  });
});

test.describe('Password rules', () => {
  for (const { password, message, title } of INVALID_PASSWORDS) {
    test(`Rejects a password ${title}`, mark(LABEL.normalNegative), async ({
      signUpPage,
      newUser,
    }) => {
      await openAndSignUp(signUpPage, {
        ...newUser,
        password,
        repeatPassword: password,
      });

      await signUpPage.assertPasswordRejected(message);
    });
  }

  for (const { password, title } of VALID_PASSWORDS) {
    test(`Accepts a password ${title}`, mark(LABEL.normalPositive), async ({
      signUpPage,
      chooseProfilePage,
      newUser,
    }) => {
      await openAndSignUp(signUpPage, {
        ...newUser,
        password,
        repeatPassword: password,
      });

      await chooseProfilePage.assertOpened();
      await chooseProfilePage.assertVisible();
    });
  }
});
