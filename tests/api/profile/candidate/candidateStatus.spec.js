import { LABEL, mark, test } from '../../../_fixtures/index';
import { VALID_PROFILE } from '../../../../src/common/testData/candidateProfile';

test('Guest has no candidate profile', mark(LABEL.criticalNegative), async ({
  candidateProfileApi,
}) => {
  const result = await candidateProfileApi.latest();

  candidateProfileApi.expectMissing(result);
});

test.describe('Candidate profile status', () => {
  test.beforeEach(async ({ signUpApi, newUser }) => {
    const signedUp = await signUpApi.signUp(newUser);

    signUpApi.expectSignedUp(signedUp, newUser);
  });

  test('A new user has no candidate profile', mark(LABEL.normalPositive), async ({
    candidateProfileApi,
  }) => {
    const result = await candidateProfileApi.latest();

    candidateProfileApi.expectMissing(result);
  });

  test('Saving the role marks the profile as draft', mark(LABEL.smoke), async ({
    candidateProfileApi,
  }) => {
    const saved = await candidateProfileApi.updateInformation(VALID_PROFILE);

    candidateProfileApi.expectInformationSaved(saved, { position: VALID_PROFILE.position });

    const result = await candidateProfileApi.latest();

    candidateProfileApi.expectDraft(result, { position: VALID_PROFILE.position });
  });
});
