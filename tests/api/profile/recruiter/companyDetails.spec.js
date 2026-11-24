import { LABEL, mark, test } from '../../../_fixtures/index';

const ROLE = 'Head of Talent';
const COMPANY = 'Northwind';

const valid = {
  position: ROLE,
  companyName: COMPANY,
};

test('Guest cannot update company details', mark(LABEL.criticalNegative), async ({
  recruiterProfileApi,
}) => {
  const { body } = await recruiterProfileApi.update(valid);

  recruiterProfileApi.expectForbidden(body);
});

test.describe('Recruiter company details API', () => {
  test.beforeEach(async ({ signUpApi, newUser }) => {
    const signedUp = await signUpApi.signUp(newUser);

    signUpApi.expectSignedUp(signedUp, newUser);
  });

  test('Rejects an empty update', mark(LABEL.criticalNegative), async ({
    recruiterProfileApi,
  }) => {
    const { body } = await recruiterProfileApi.update({});

    recruiterProfileApi.expectRejected(body, {
      position: 'REQUIRED',
      companyName: 'REQUIRED',
    });
  });

  test('Rejects an update without a role', mark(LABEL.normalNegative), async ({
    recruiterProfileApi,
  }) => {
    const { body } = await recruiterProfileApi.update({ companyName: COMPANY });

    recruiterProfileApi.expectRejected(body, { position: 'REQUIRED' });
  });

  test('Rejects an update without a company', mark(LABEL.normalNegative), async ({
    recruiterProfileApi,
  }) => {
    const { body } = await recruiterProfileApi.update({ position: ROLE });

    recruiterProfileApi.expectRejected(body, { companyName: 'REQUIRED' });
  });

  test('Rejects a blank role and company', mark(LABEL.normalNegative), async ({
    recruiterProfileApi,
  }) => {
    const { body } = await recruiterProfileApi.update({
      position: '   ',
      companyName: '   ',
    });

    recruiterProfileApi.expectRejected(body, {
      position: 'REQUIRED',
      companyName: 'REQUIRED',
    });
  });

  test('Rejects a blank role', mark(LABEL.normalNegative), async ({
    recruiterProfileApi,
  }) => {
    const { body } = await recruiterProfileApi.update({
      position: '   ',
      companyName: COMPANY,
    });

    recruiterProfileApi.expectRejected(body, { position: 'REQUIRED' });
  });

  test('Rejects a blank company', mark(LABEL.normalNegative), async ({
    recruiterProfileApi,
  }) => {
    const { body } = await recruiterProfileApi.update({
      position: ROLE,
      companyName: '   ',
    });

    recruiterProfileApi.expectRejected(body, { companyName: 'REQUIRED' });
  });

  test('Rejects empty role and company', mark(LABEL.normalNegative), async ({
    recruiterProfileApi,
  }) => {
    const { body } = await recruiterProfileApi.update({
      position: '',
      companyName: '',
    });

    recruiterProfileApi.expectRejected(body, {
      position: 'REQUIRED',
      companyName: 'REQUIRED',
    });
  });

  test('Rejects null role and company', mark(LABEL.normalNegative), async ({
    recruiterProfileApi,
  }) => {
    const { body } = await recruiterProfileApi.update({
      position: null,
      companyName: null,
    });

    recruiterProfileApi.expectRejected(body, {
      position: 'REQUIRED',
      companyName: 'REQUIRED',
    });
  });

  test('Rejects a number instead of text', mark(LABEL.normalNegative), async ({
    recruiterProfileApi,
  }) => {
    const { body } = await recruiterProfileApi.update({
      position: 12,
      companyName: 34,
    });

    recruiterProfileApi.expectNotString(body);
  });

  test('Saves role and company', mark(LABEL.normalPositive), async ({
    recruiterProfileApi,
  }) => {
    const response = await recruiterProfileApi.update(valid);

    recruiterProfileApi.expectSaved(response, {
      position: ROLE,
      companyName: COMPANY,
    });
  });
});
