import { LABEL, mark, test } from '../../../_fixtures/index';
import {
  EMPLOYMENT_ID,
  ENGLISH_ID,
  EXPERIENCE_ID,
  MISSING_CITY,
  SALARY_LIMIT,
  VALID_EXPECTATIONS,
} from '../../../../src/common/testData/jobExpectations';

const monthly = SALARY_LIMIT.monthly;

function expectations(overrides = {}) {
  return {
    ...VALID_EXPECTATIONS,
    cities: [...VALID_EXPECTATIONS.cities],
    employmentLocationsIds: [...VALID_EXPECTATIONS.employmentLocationsIds],
    ...overrides,
  };
}

test('Guest cannot update job expectations', mark(LABEL.criticalNegative), async ({
  candidateProfileApi,
}) => {
  const { body } = await candidateProfileApi.update(expectations());

  candidateProfileApi.expectForbidden(body);
});

test.describe('Candidate job expectations API', () => {
  test.beforeEach(async ({ signUpApi, newUser }) => {
    const signedUp = await signUpApi.signUp(newUser);

    signUpApi.expectSignedUp(signedUp, newUser);
  });

  test('Rejects an empty update', mark(LABEL.criticalNegative), async ({
    candidateProfileApi,
  }) => {
    const { body } = await candidateProfileApi.update({});

    candidateProfileApi.expectNotSaved(body);
  });

  test('Rejects an update without salary', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const payload = expectations();
    delete payload.salary;

    const { body } = await candidateProfileApi.update(payload);

    candidateProfileApi.expectNotSaved(body);
  });

  test('Rejects an update without job experience', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const payload = expectations();
    delete payload.jobExperienceId;

    const { body } = await candidateProfileApi.update(payload);

    candidateProfileApi.expectNotSaved(body);
  });

  test('Rejects an update without English level', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const payload = expectations();
    delete payload.englishLevelId;

    const { body } = await candidateProfileApi.update(payload);

    candidateProfileApi.expectNotSaved(body);
  });

  test('Rejects an update without a city', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const { body } = await candidateProfileApi.update(expectations({ cities: [] }));

    candidateProfileApi.expectNotSaved(body);
  });

  test('Rejects a word in salary', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const { body } = await candidateProfileApi.update(expectations({ salary: 'abc' }));

    candidateProfileApi.expectSalaryNotNumeric(body);
  });

  test('Rejects salary below the monthly minimum', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const { body } = await candidateProfileApi.update(expectations({ salary: monthly.below }));

    candidateProfileApi.expectNotSaved(body);
  });

  test('Saves salary at the monthly minimum', mark(LABEL.normalPositive), async ({
    candidateProfileApi,
  }) => {
    const response = await candidateProfileApi.update(expectations({ salary: monthly.min }));

    candidateProfileApi.expectSaved(response, { salary: monthly.min });
  });

  test('Saves salary at the monthly maximum', mark(LABEL.normalPositive), async ({
    candidateProfileApi,
  }) => {
    const response = await candidateProfileApi.update(expectations({ salary: monthly.max }));

    candidateProfileApi.expectSaved(response, { salary: monthly.max });
  });

  test('Rejects salary above the monthly maximum', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const { body } = await candidateProfileApi.update(expectations({ salary: monthly.above }));

    candidateProfileApi.expectNotSaved(body);
  });

  test('Rejects a city that does not exist', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const { body } = await candidateProfileApi.update(expectations({ cities: [MISSING_CITY] }));

    candidateProfileApi.expectNotSaved(body);
  });

  test('Rejects an unknown job experience', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const { body } = await candidateProfileApi.update(expectations({
      jobExperienceId: EXPERIENCE_ID.unknown,
    }));

    candidateProfileApi.expectNotSaved(body);
  });

  test('Rejects an unknown English level', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const { body } = await candidateProfileApi.update(expectations({
      englishLevelId: ENGLISH_ID.unknown,
    }));

    candidateProfileApi.expectNotSaved(body);
  });

  test('Rejects an unknown employment option', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const { body } = await candidateProfileApi.update(expectations({
      employmentLocationsIds: [EMPLOYMENT_ID.unknown],
    }));

    candidateProfileApi.expectNotSaved(body);
  });
});
