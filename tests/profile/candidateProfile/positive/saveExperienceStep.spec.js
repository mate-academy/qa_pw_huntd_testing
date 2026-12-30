import { test } from "../../../_fixtures/fixtures";
import {
  PROFILE_DATA,
  PROFILE_URLS,
} from "../../../../src/ui/constants/candidateProfile";

test('TC-CPROF-SU-006: Save "Experience" step', async ({
  signedInCandidate,
  profileFacade,
  candidateProfilePage,
}) => {
  await profileFacade.completeUntil(PROFILE_DATA, "expectations");
  await candidateProfilePage.addWorkplaceManually(PROFILE_DATA.workplace);
  await candidateProfilePage.clickSaveAndContinue(PROFILE_URLS.bio);
  await candidateProfilePage.assertUrl(PROFILE_URLS.bio);
});
