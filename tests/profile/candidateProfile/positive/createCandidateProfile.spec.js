import { test } from "../../../_fixtures/fixtures";
import {
  PROFILE_DATA,
  PROFILE_URLS,
} from "../../../../src/ui/constants/candidateProfile";

test("TC-CPROF-SU-016: Create a candidate profile and activate it", async ({
  signedInCandidate,
  candidateProfilePage,
}) => {
  await candidateProfilePage.open();
  await candidateProfilePage.fillRoleStep(PROFILE_DATA);
  await candidateProfilePage.clickSaveAndContinue();
  await candidateProfilePage.assertUrl(PROFILE_URLS.expectations);

  await candidateProfilePage.fillExpectationsStep(PROFILE_DATA);
  await candidateProfilePage.clickSaveAndContinue(PROFILE_URLS.experience);
  await candidateProfilePage.assertUrl(PROFILE_URLS.experience);

  await candidateProfilePage.addWorkplaceManually(PROFILE_DATA.workplace);
  await candidateProfilePage.clickSaveAndContinue();
  await candidateProfilePage.assertUrl(PROFILE_URLS.bio);

  await candidateProfilePage.fillBioStep(PROFILE_DATA);
  await candidateProfilePage.clickSaveAndContinue();
  await candidateProfilePage.assertUrl(PROFILE_URLS.contacts);

  await candidateProfilePage.fillContacts(PROFILE_DATA);
  await candidateProfilePage.clickActivateProfile();
  await candidateProfilePage.assertFeedbackPage();
});
