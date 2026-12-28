import { test } from "../../../_fixtures/fixtures";
import { PROFILE_DATA } from "../../../../src/ui/constants/candidateProfile";

test('TC-CPROF-SU-004: Open "Job experience" form with "Add manually" button', async ({
  signedInCandidate,
  profileFacade,
  candidateProfilePage,
}) => {
  await profileFacade.completeUntil(PROFILE_DATA, "expectations");
  await candidateProfilePage.clickAddManually();
  await candidateProfilePage.assertWorkplaceFormDisplayed();
});
