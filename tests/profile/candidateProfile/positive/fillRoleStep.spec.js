import { test } from "../../../_fixtures/fixtures";
import {
  PROFILE_DATA,
  PROFILE_URLS,
} from "../../../../src/ui/constants/candidateProfile";

test('TC-CPROF-SU-001: Fill "Role" step with valid data', async ({
  signedInCandidate,
  candidateProfilePage,
}) => {
  await candidateProfilePage.open();
  await candidateProfilePage.assertFirstStepDisplayed();

  await candidateProfilePage.fillRoleStep(PROFILE_DATA);
  await candidateProfilePage.clickSaveAndContinue(PROFILE_URLS.expectations);
  await candidateProfilePage.assertUrl(PROFILE_URLS.expectations);
  await candidateProfilePage.assertDraftStatus();
});
