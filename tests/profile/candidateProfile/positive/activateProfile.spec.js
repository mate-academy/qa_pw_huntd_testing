import { test } from "../../../_fixtures/fixtures";
import { PROFILE_DATA } from "../../../../src/ui/constants/candidateProfile";

test("TC-CPROF-SU-009: Activate profile with valid data", async ({
  signedInCandidate,
  profileFacade,
  candidateProfilePage,
}) => {
  await profileFacade.completeUntil(PROFILE_DATA, "bio");
  await candidateProfilePage.fillContacts(PROFILE_DATA);
  await candidateProfilePage.clickActivateProfile();
  await candidateProfilePage.assertFeedbackDetails();
});
