import { LABEL, mark, test } from '../../../_fixtures/index';
import { VALID_PROFILE } from '../../../../src/common/testData/candidateProfile';

test('Guest has no candidate profile', mark(LABEL.criticalNegative), async ({
  candidateProfileApi,
}) => {
  const result = await candidateProfileApi.latest();

  candidateProfileApi.assertMissing(result);
});

test.describe('Candidate profile status', () => {
  test.beforeEach(async ({ signUpApi, newUser }) => {
    const signedUp = await signUpApi.signUp(newUser);

    signUpApi.assertSignedUp(signedUp, newUser);
  });

  test('A new user has no candidate profile', mark(LABEL.normalPositive), async ({
    candidateProfileApi,
  }) => {
    const result = await candidateProfileApi.latest();

    candidateProfileApi.assertMissing(result);
  });

  test('Saving the role marks the profile as draft', mark(LABEL.smoke), async ({
    candidateProfileApi,
  }) => {
    const saved = await candidateProfileApi.updateInformation(VALID_PROFILE);

    candidateProfileApi.assertInformationSaved(saved, { position: VALID_PROFILE.position });

    const result = await candidateProfileApi.latest();

    candidateProfileApi.assertDraft(result, { position: VALID_PROFILE.position });
  });
});
