import { test } from "../../../_fixtures/fixtures";
import {
  PROFILE_DATA,
  PROFILE_URLS,
  PROFILE_ERRORS,
} from "../../../../src/ui/constants/candidateProfile";

test('TC-CPROF-SU-013: Save "Expectations" step with empty fields', async ({
  signedInCandidate,
  profileFacade,
  candidateProfilePage,
}) => {
  await profileFacade.completeUntil(PROFILE_DATA, "role");
  await candidateProfilePage.clickSaveAndContinue();
  await candidateProfilePage.assertUrl(PROFILE_URLS.expectations);
  await candidateProfilePage.assertErrors([
    PROFILE_ERRORS.SALARY_REQUIRED,
    PROFILE_ERRORS.EXPERIENCE_REQUIRED,
    PROFILE_ERRORS.ENGLISH_REQUIRED,
  ]);
});
