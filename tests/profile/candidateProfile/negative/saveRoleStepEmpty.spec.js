import { test } from "../../../_fixtures/fixtures";
import {
  PROFILE_URLS,
  PROFILE_ERRORS,
} from "../../../../src/ui/constants/candidateProfile";

test('TC-CPROF-SU-011: Save "Role" step with empty fields', async ({
  signedInCandidate,
  candidateProfilePage,
}) => {
  await candidateProfilePage.open();
  await candidateProfilePage.clickSaveAndContinue();
  await candidateProfilePage.assertUrl(PROFILE_URLS.role);
  await candidateProfilePage.assertErrors([
    PROFILE_ERRORS.POSITION_REQUIRED,
    PROFILE_ERRORS.ROLE_REQUIRED,
    PROFILE_ERRORS.SKILLS_REQUIRED,
  ]);
});
