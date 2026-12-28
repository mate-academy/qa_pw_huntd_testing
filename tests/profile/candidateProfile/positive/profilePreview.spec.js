import { test } from "../../../_fixtures/fixtures";
import { PROFILE_DATA } from "../../../../src/ui/constants/candidateProfile";

test("TC-CPROF-SU-010: Candidate profile preview is displayed", async ({
  activeCandidate,
  candidateProfilePage,
}) => {
  await candidateProfilePage.openPreview();
  await candidateProfilePage.assertPreviewDisplayed(
    PROFILE_DATA,
    activeCandidate.email,
  );
});
