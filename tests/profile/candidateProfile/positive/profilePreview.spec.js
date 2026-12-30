import { test } from "../../../_fixtures/fixtures";
import { PROFILE_DATA } from "../../../../src/ui/constants/candidateProfile";

test("TC-CPROF-SU-010: Candidate profile preview is displayed", async ({
  activeCandidate,
  candidateProfilePage,
}) => {
  await candidateProfilePage.openPreview();
  await candidateProfilePage.assertPreviewSummary(PROFILE_DATA);
  await candidateProfilePage.assertPreviewStatus();
  await candidateProfilePage.assertPreviewSkillsAndRoles(PROFILE_DATA);
  await candidateProfilePage.assertPreviewWorkplace(PROFILE_DATA);
  await candidateProfilePage.assertPreviewContacts(
    PROFILE_DATA,
    activeCandidate.email,
  );
});
