import { LABEL, mark, test } from '../../../_fixtures/index';
import {
  POSITION,
  ROLE_ID,
  SKILL_ID,
  SKILL_IDS,
  VALID_PROFILE,
} from '../../../../src/common/testData/candidateProfile';

const minimumSkills = SKILL_IDS.slice(0, 5);
const maximumSkills = SKILL_IDS.slice(0, 15);

function profile(overrides = {}) {
  return {
    ...VALID_PROFILE,
    specializationsIds: [...VALID_PROFILE.specializationsIds],
    technologiesIds: [...VALID_PROFILE.technologiesIds],
    ...overrides,
  };
}

test('Guest cannot update profile information', mark(LABEL.criticalNegative), async ({
  candidateProfileApi,
}) => {
  const { body } = await candidateProfileApi.updateInformation(profile());

  candidateProfileApi.expectForbidden(body);
});

test.describe('Candidate profile information API', () => {
  test.beforeEach(async ({ signUpApi, newUser }) => {
    const signedUp = await signUpApi.signUp(newUser);

    signUpApi.expectSignedUp(signedUp, newUser);
  });

  test('Rejects an update without a position', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const payload = profile();
    delete payload.position;

    const { body } = await candidateProfileApi.updateInformation(payload);

    candidateProfileApi.expectNotSaved(body);
  });

  test('Rejects a blank position', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const { body } = await candidateProfileApi.updateInformation(profile({ position: '   ' }));

    candidateProfileApi.expectNotSaved(body);
  });

  test('Rejects an update without a role', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const payload = profile();
    delete payload.specializationsIds;

    const { body } = await candidateProfileApi.updateInformation(payload);

    candidateProfileApi.expectNotSaved(body);
  });

  test('Rejects an empty role list', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const { body } = await candidateProfileApi.updateInformation(profile({
      specializationsIds: [],
    }));

    candidateProfileApi.expectNotSaved(body);
  });

  test('Rejects an update without skills', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const payload = profile();
    delete payload.technologiesIds;

    const { body } = await candidateProfileApi.updateInformation(payload);

    candidateProfileApi.expectNotSaved(body);
  });

  test('Rejects fewer than 5 skills', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const { body } = await candidateProfileApi.updateInformation(profile({
      technologiesIds: minimumSkills.slice(0, 4),
    }));

    candidateProfileApi.expectNotSaved(body);
  });

  test('Saves 5 skills', mark(LABEL.normalPositive), async ({
    candidateProfileApi,
  }) => {
    const response = await candidateProfileApi.updateInformation(profile({
      technologiesIds: minimumSkills,
    }));

    candidateProfileApi.expectInformationSaved(response, { position: POSITION });
  });

  test('Saves 15 skills', mark(LABEL.normalPositive), async ({
    candidateProfileApi,
  }) => {
    const response = await candidateProfileApi.updateInformation(profile({
      technologiesIds: maximumSkills,
    }));

    candidateProfileApi.expectInformationSaved(response, { position: POSITION });
  });

  test('Rejects more than 15 skills', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const { body } = await candidateProfileApi.updateInformation(profile({
      technologiesIds: SKILL_IDS,
    }));

    candidateProfileApi.expectNotSaved(body);
  });

  test('Rejects a role that does not exist', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const { body } = await candidateProfileApi.updateInformation(profile({
      specializationsIds: [ROLE_ID.unknown],
    }));

    candidateProfileApi.expectNotSaved(body);
  });

  test('Rejects a skill that does not exist', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const { body } = await candidateProfileApi.updateInformation(profile({
      technologiesIds: [SKILL_ID.unknown, ...minimumSkills.slice(0, 4)],
    }));

    candidateProfileApi.expectNotSaved(body);
  });

  test('Rejects a word instead of a role id', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const { body } = await candidateProfileApi.updateInformation(profile({
      specializationsIds: ['FRONTEND'],
    }));

    candidateProfileApi.expectNotInteger(body);
  });

  test('Rejects a word instead of a skill id', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const { body } = await candidateProfileApi.updateInformation(profile({
      technologiesIds: ['JavaScript'],
    }));

    candidateProfileApi.expectNotInteger(body);
  });

  test('Rejects the same role twice', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const { body } = await candidateProfileApi.updateInformation(profile({
      specializationsIds: [ROLE_ID.frontend, ROLE_ID.frontend],
    }));

    candidateProfileApi.expectNotSaved(body);
  });

  test('Rejects the same skill twice', mark(LABEL.normalNegative), async ({
    candidateProfileApi,
  }) => {
    const { body } = await candidateProfileApi.updateInformation(profile({
      technologiesIds: [...minimumSkills, SKILL_ID.javaScript],
    }));

    candidateProfileApi.expectNotSaved(body);
  });
});
