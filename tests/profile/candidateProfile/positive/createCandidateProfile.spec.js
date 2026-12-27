import { test, expect } from "../../../_fixtures/fixtures";
import { PROFILE_DATA } from "../../../../src/ui/constants/candidateProfile";

test("TC-CPROF-SU-016: Create a candidate profile and activate it", async ({
  page,
  signedInCandidate,
  candidateProfilePage,
}) => {
  await candidateProfilePage.open();
  await candidateProfilePage.fillRoleStep(PROFILE_DATA);
  await candidateProfilePage.clickSaveAndContinue();
  await expect(page).toHaveURL(/\/profile\/candidate\/job-expectations/);

  await candidateProfilePage.fillExpectationsStep(PROFILE_DATA);
  await candidateProfilePage.clickSaveAndContinue(
    /\/profile\/candidate\/experience/,
  );
  await expect(page).toHaveURL(/\/profile\/candidate\/experience/);

  await candidateProfilePage.addWorkplaceManually(PROFILE_DATA.workplace);
  await candidateProfilePage.clickSaveAndContinue();
  await expect(page).toHaveURL(/\/profile\/candidate\/bio/);

  await candidateProfilePage.fillBioStep(PROFILE_DATA);
  await candidateProfilePage.clickSaveAndContinue();
  await expect(page).toHaveURL(/\/profile\/contacts\?preview=candidate/);

  await candidateProfilePage.fillContacts(PROFILE_DATA);
  await candidateProfilePage.clickActivateProfile();
  await candidateProfilePage.assertFeedbackPage();
});
