import { test } from "../../../_fixtures/fixtures";
import { PROFILE_DATA } from "../../../../src/ui/constants/candidateProfile";

test("TC-CPROF-SU-005: Add job experience manually", async ({
  signedInCandidate,
  profileFacade,
  candidateProfilePage,
}) => {
  await profileFacade.completeUntil(PROFILE_DATA, "expectations");
  await candidateProfilePage.addWorkplaceManually(PROFILE_DATA.workplace);
  await candidateProfilePage.assertWorkplaceAdded(PROFILE_DATA.workplace);
});
