import { test } from "../../../_fixtures/fixtures";
import {
  PROFILE_DATA,
  PROFILE_URLS,
} from "../../../../src/ui/constants/candidateProfile";

test('TC-CPROF-SU-007: Fill "Bio" step with valid data', async ({
  signedInCandidate,
  profileFacade,
  candidateProfilePage,
}) => {
  await profileFacade.completeUntil(PROFILE_DATA, "experience");
  await candidateProfilePage.assertUrl(PROFILE_URLS.bio);
  await candidateProfilePage.assertBioDisplayed();

  await candidateProfilePage.fillBioStep(PROFILE_DATA);
  await candidateProfilePage.clickSaveAndContinue(PROFILE_URLS.contacts);
  await candidateProfilePage.assertUrl(PROFILE_URLS.contacts);
});
