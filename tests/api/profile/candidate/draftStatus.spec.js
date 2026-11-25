import { LABEL, mark, test } from '../../../_fixtures/index';
import { ACHIEVEMENTS } from '../../../../src/common/testData/candidateBio';
import { POSITION, VALID_PROFILE } from '../../../../src/common/testData/candidateProfile';
import { VALID_EXPECTATIONS } from '../../../../src/common/testData/jobExpectations';

function profile() {
  return {
    ...VALID_PROFILE,
    specializationsIds: [...VALID_PROFILE.specializationsIds],
    technologiesIds: [...VALID_PROFILE.technologiesIds],
  };
}

function expectations() {
  return {
    ...VALID_EXPECTATIONS,
    cities: VALID_EXPECTATIONS.cities.map((city) => ({ ...city })),
    employmentLocationsIds: [...VALID_EXPECTATIONS.employmentLocationsIds],
  };
}

test('Guest has no candidate profile', mark(LABEL.normalPositive), async ({
  candidateProfileApi,
}) => {
  candidateProfileApi.expectMissing(await candidateProfileApi.latest());
});

test.describe('Candidate draft status API', () => {
  test.beforeEach(async ({ signUpApi, newUser }) => {
    const signedUp = await signUpApi.signUp(newUser);

    signUpApi.expectSignedUp(signedUp, newUser);
  });

  test('A new account has no candidate profile', mark(LABEL.normalPositive), async ({
    candidateProfileApi,
  }) => {
    candidateProfileApi.expectMissing(await candidateProfileApi.latest());
  });

  test('Saving the role sets draft', mark(LABEL.smoke), async ({
    candidateProfileApi,
  }) => {
    const response = await candidateProfileApi.updateInformation(profile());

    candidateProfileApi.expectInformationSaved(response, { position: POSITION });
    candidateProfileApi.expectDraft(await candidateProfileApi.latest(), { position: POSITION });
  });

  test('Saving job expectations sets draft', mark(LABEL.smoke), async ({
    candidateProfileApi,
  }) => {
    const saved = expectations();
    const response = await candidateProfileApi.update(saved);

    candidateProfileApi.expectSaved(response, { salary: saved.salary });
    candidateProfileApi.expectDraft(await candidateProfileApi.latest(), {
      salary: saved.salary,
      position: null,
    });
  });

  test('Saving achievements sets draft', mark(LABEL.smoke), async ({
    candidateProfileApi,
  }) => {
    const response = await candidateProfileApi.updateBio({ achievements: ACHIEVEMENTS });

    candidateProfileApi.expectBioSaved(response, { achievements: ACHIEVEMENTS });
    candidateProfileApi.expectDraft(await candidateProfileApi.latest(), {
      achievements: ACHIEVEMENTS,
      position: null,
    });
  });
});
