import { expect, LABEL, mark, test } from '../../../_fixtures/index';
import { SignUpApi } from '../../../../src/api/SignUpApi';
import {
  CYRILLIC_EMAIL,
  INVALID_PASSWORDS,
  MALFORMED_EMAILS,
  VALID_PASSWORDS,
  WRONG_EMAILS,
} from '../../../../src/common/testData/registrationCases';

const wrongEmails = [...WRONG_EMAILS, ...MALFORMED_EMAILS];

test.describe('Negative registration API', () => {
  test('Returns required errors when the fields are empty', mark(LABEL.normalNegative), async ({
    signUpApi,
  }) => {
    const { body } = await signUpApi.signUp({ email: '', password: '', repeatPassword: '' });

    signUpApi.assertRejected(body, {
      email: 'REQUIRED',
      password: 'REQUIRED',
      repeatPassword: 'REQUIRED',
    });
  });

  test('Returns email required when email is empty', mark(LABEL.minorNegative), async ({
    signUpApi,
    newUser,
  }) => {
    const { body } = await signUpApi.signUp({ ...newUser, email: '' });

    signUpApi.assertRejected(body, { email: 'REQUIRED' });
  });

  test('Returns email required when email is blank', mark(LABEL.minorNegative), async ({
    signUpApi,
    newUser,
  }) => {
    const { body } = await signUpApi.signUp({ ...newUser, email: '   ' });

    signUpApi.assertRejected(body, { email: 'REQUIRED' });
  });

  test('Returns password errors when password and repeat are empty', mark(LABEL.minorNegative), async ({
    signUpApi,
    newUser,
  }) => {
    const { body } = await signUpApi.signUp({
      ...newUser,
      password: '',
      repeatPassword: '',
    });

    signUpApi.assertRejected(body, {
      password: 'REQUIRED',
      repeatPassword: 'REQUIRED',
    });
  });

  test('Returns repeat password required when repeat is empty', mark(LABEL.minorNegative), async ({
    signUpApi,
    newUser,
  }) => {
    const { body } = await signUpApi.signUp({ ...newUser, repeatPassword: '' });

    signUpApi.assertRejected(body, { repeatPassword: 'REQUIRED' });
  });

  test('Returns password required and mismatch when repeat is filled alone', mark(LABEL.normalNegative), async ({
    signUpApi,
    newUser,
  }) => {
    const { body } = await signUpApi.signUp({
      ...newUser,
      password: '',
      repeatPassword: newUser.password,
    });

    signUpApi.assertRejected(body, {
      password: 'REQUIRED',
      repeatPassword: 'FIELDS_NOT_EQUAL',
    });
  });

  for (const email of wrongEmails) {
    test(`Returns wrong email for ${email}`, mark(LABEL.minorNegative), async ({
      signUpApi,
      newUser,
    }) => {
      const { body } = await signUpApi.signUp({ ...newUser, email });

      signUpApi.assertRejected(body, { email: 'WRONG_EMAIL' });
    });
  }

  test('Does not register an email with cyrillic letters', mark(LABEL.minorNegative), async ({
    signUpApi,
    newUser,
  }) => {
    const { body } = await signUpApi.signUp({ ...newUser, email: CYRILLIC_EMAIL });

    expect(body.data?.signUp ?? null).toBeNull();
    expect(body.errors).toBeTruthy();
  });

  test('Returns an error when passwords do not match', mark(LABEL.criticalNegative), async ({
    signUpApi,
    newUser,
  }) => {
    const { body } = await signUpApi.signUp({
      ...newUser,
      repeatPassword: `${newUser.password}a`,
    });

    signUpApi.assertRejected(body, { repeatPassword: 'FIELDS_NOT_EQUAL' });
  });

  test('Returns password required when the password is blank', mark(LABEL.minorNegative), async ({
    signUpApi,
    newUser,
  }) => {
    const { body } = await signUpApi.signUp({
      ...newUser,
      password: '        ',
      repeatPassword: '        ',
    });

    signUpApi.assertRejected(body, {
      password: 'REQUIRED',
      repeatPassword: 'REQUIRED',
    });
  });

  test('Returns an error when the email is already taken', mark(LABEL.criticalNegative), async ({
    playwright,
    newUser,
  }) => {
    const firstContext = await playwright.request.newContext();
    const secondContext = await playwright.request.newContext();
  
    try {
      const firstApi = new SignUpApi(firstContext);
      const secondApi = new SignUpApi(secondContext);
  
      const created = await firstApi.signUp(newUser);
      const duplicate = await secondApi.signUp(newUser);
  
      expect(created.body.data.signUp.email).toBe(newUser.email);
      expect(duplicate.body.data?.signUp ?? null).toBeNull();
      expect(duplicate.body.errors[0].message).toContain('register_email_already_taken');
    } finally {
      await firstContext.dispose();
      await secondContext.dispose();
    }
  });

  for (const { password, title } of INVALID_PASSWORDS) {
    test(`Rejects a password ${title}`, mark(LABEL.normalNegative), async ({
      signUpApi,
      newUser,
    }) => {
      const { body } = await signUpApi.signUp({
        ...newUser,
        password,
        repeatPassword: password,
      });

      expect(body.data?.signUp ?? null, `${title} was accepted`).toBeNull();
    });
  }

  for (const { password, title } of VALID_PASSWORDS) {
    test(`Accepts a password ${title}`, mark(LABEL.normalPositive), async ({
      signUpApi,
      newUser,
    }) => {
      const { body } = await signUpApi.signUp({
        ...newUser,
        password,
        repeatPassword: password,
      });

      expect(body.errors).toBeUndefined();
      expect(body.data.signUp.email).toBe(newUser.email);
    });
  }
});
