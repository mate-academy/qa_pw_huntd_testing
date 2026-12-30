import { test } from "../../../_fixtures/fixtures";
import {
  PROFILE_DATA,
  PROFILE_URLS,
  PROFILE_ERRORS,
} from "../../../../src/ui/constants/candidateProfile";

test('TC-CPROF-SU-014: Save "Bio" step with empty "Achievements / Key results" field', async ({
  signedInCandidate,
  profileFacade,
  candidateProfilePage,
}) => {
  await profileFacade.completeUntil(PROFILE_DATA, "experience");
  await candidateProfilePage.clickSaveAndContinue();
  await candidateProfilePage.assertUrl(PROFILE_URLS.bio);
  await candidateProfilePage.assertErrors([
    PROFILE_ERRORS.ACHIEVEMENTS_REQUIRED,
  ]);
});
