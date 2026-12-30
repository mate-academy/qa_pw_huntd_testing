import { test } from "../../../_fixtures/fixtures";
import {
  PROFILE_DATA,
  PROFILE_URLS,
} from "../../../../src/ui/constants/candidateProfile";

test('TC-CPROF-SU-008: "Contact Information" page is displayed', async ({
  signedInCandidate,
  profileFacade,
  candidateProfilePage,
}) => {
  await profileFacade.completeUntil(PROFILE_DATA, "bio");
  await candidateProfilePage.assertUrl(PROFILE_URLS.contacts);
  await candidateProfilePage.assertContactsDisplayed();
});
