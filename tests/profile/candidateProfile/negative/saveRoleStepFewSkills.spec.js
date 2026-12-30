import { test } from "../../../_fixtures/fixtures";
import {
  PROFILE_DATA,
  PROFILE_URLS,
  PROFILE_ERRORS,
} from "../../../../src/ui/constants/candidateProfile";

test('TC-CPROF-SU-012: Save "Role" step with less than 5 core technical skills', async ({
  signedInCandidate,
  candidateProfilePage,
}) => {
  await candidateProfilePage.open();
  await candidateProfilePage.fillRoleStep({
    ...PROFILE_DATA,
    skills: ["CI/CD"],
  });
  await candidateProfilePage.clickSaveAndContinue();
  await candidateProfilePage.assertUrl(PROFILE_URLS.role);
  await candidateProfilePage.assertErrors([PROFILE_ERRORS.SKILLS_REQUIRED]);
});
