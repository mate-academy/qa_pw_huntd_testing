import { test } from "../../../_fixtures/fixtures";
import {
  PROFILE_DATA,
  PROFILE_URLS,
} from "../../../../src/ui/constants/candidateProfile";

test('TC-CPROF-SU-002: Fill "Expectations" step with valid data', async ({
  signedInCandidate,
  profileFacade,
  candidateProfilePage,
}) => {
  await profileFacade.completeUntil(PROFILE_DATA, "role");
  await candidateProfilePage.assertUrl(PROFILE_URLS.expectations);
  await candidateProfilePage.assertExpectationsDisplayed();

  await candidateProfilePage.fillExpectationsStep(PROFILE_DATA);
  await candidateProfilePage.clickSaveAndContinue(PROFILE_URLS.experience);
  await candidateProfilePage.assertUrl(PROFILE_URLS.experience);
});
