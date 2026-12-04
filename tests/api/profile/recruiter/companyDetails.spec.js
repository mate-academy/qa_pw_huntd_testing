import { LABEL, mark, test } from '../../../_fixtures/index';
import { RECRUITER_COMPANY, RECRUITER_ROLE } from '../../../../src/common/testData/recruiterCompany';

const ROLE = RECRUITER_ROLE;
const COMPANY = RECRUITER_COMPANY;

const valid = {
  position: ROLE,
  companyName: COMPANY,
};

test('Guest cannot update company details', mark(LABEL.criticalNegative), async ({
  recruiterProfileApi,
}) => {
  const { body } = await recruiterProfileApi.update(valid);

  recruiterProfileApi.assertForbidden(body);
});

test.describe('Recruiter company details API', () => {
  test.beforeEach(async ({ signUpApi, newUser }) => {
    const signedUp = await signUpApi.signUp(newUser);

    signUpApi.assertSignedUp(signedUp, newUser);
  });

  test('Rejects an empty update', mark(LABEL.criticalNegative), async ({
    recruiterProfileApi,
  }) => {
    const { body } = await recruiterProfileApi.update({});

    recruiterProfileApi.assertRejected(body, {
      position: 'REQUIRED',
      companyName: 'REQUIRED',
    });
  });

  test('Rejects an update without a role', mark(LABEL.normalNegative), async ({
    recruiterProfileApi,
  }) => {
    const { body } = await recruiterProfileApi.update({ companyName: COMPANY });

    recruiterProfileApi.assertRejected(body, { position: 'REQUIRED' });
  });

  test('Rejects an update without a company', mark(LABEL.normalNegative), async ({
    recruiterProfileApi,
  }) => {
    const { body } = await recruiterProfileApi.update({ position: ROLE });

    recruiterProfileApi.assertRejected(body, { companyName: 'REQUIRED' });
  });

  test('Rejects a blank role and company', mark(LABEL.normalNegative), async ({
    recruiterProfileApi,
  }) => {
    const { body } = await recruiterProfileApi.update({
      position: '   ',
      companyName: '   ',
    });

    recruiterProfileApi.assertRejected(body, {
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

    recruiterProfileApi.assertRejected(body, { position: 'REQUIRED' });
  });

  test('Rejects a blank company', mark(LABEL.normalNegative), async ({
    recruiterProfileApi,
  }) => {
    const { body } = await recruiterProfileApi.update({
      position: ROLE,
      companyName: '   ',
    });

    recruiterProfileApi.assertRejected(body, { companyName: 'REQUIRED' });
  });

  test('Rejects empty role and company', mark(LABEL.normalNegative), async ({
    recruiterProfileApi,
  }) => {
    const { body } = await recruiterProfileApi.update({
      position: '',
      companyName: '',
    });

    recruiterProfileApi.assertRejected(body, {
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

    recruiterProfileApi.assertRejected(body, {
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

    recruiterProfileApi.assertNotString(body);
  });

  test('Saves role and company', mark(LABEL.normalPositive), async ({
    recruiterProfileApi,
  }) => {
    const response = await recruiterProfileApi.update(valid);

    recruiterProfileApi.assertSaved(response, {
      position: ROLE,
      companyName: COMPANY,
    });
  });
});
