import { test } from "../../../_fixtures/fixtures";
import {
  PROFILE_DATA,
  PROFILE_URLS,
  PROFILE_ERRORS,
} from "../../../../src/ui/constants/candidateProfile";

test('TC-CPROF-SU-015: Activate profile with empty "First name" and "Last name" fields', async ({
  signedInCandidate,
  profileFacade,
  candidateProfilePage,
}) => {
  await profileFacade.completeUntil(PROFILE_DATA, "bio");
  await candidateProfilePage.clickActivateProfile();
  await candidateProfilePage.assertUrl(PROFILE_URLS.contacts);
  await candidateProfilePage.assertErrors([
    PROFILE_ERRORS.FIRST_NAME_REQUIRED,
    PROFILE_ERRORS.LAST_NAME_REQUIRED,
  ]);
});
