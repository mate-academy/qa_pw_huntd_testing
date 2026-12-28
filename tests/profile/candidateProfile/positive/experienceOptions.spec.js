import { test } from "../../../_fixtures/fixtures";
import {
  PROFILE_DATA,
  PROFILE_URLS,
} from "../../../../src/ui/constants/candidateProfile";

test('TC-CPROF-SU-003: "Upload from LinkedIn" and "Add manually" options are displayed', async ({
  signedInCandidate,
  profileFacade,
  candidateProfilePage,
}) => {
  await profileFacade.completeUntil(PROFILE_DATA, "expectations");
  await candidateProfilePage.assertUrl(PROFILE_URLS.experience);
  await candidateProfilePage.assertExperienceOptionsDisplayed();
});
