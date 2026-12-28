import { test } from "../../../_fixtures/fixtures";
import {
  RECRUITER_DATA,
  RECRUITER_URLS,
} from "../../../../src/ui/constants/recruiterProfile";

test('TC-RPROF-SU-004: "Let\'s find your first engineers!" page is displayed', async ({
  signedInRecruiter,
  profileFacade,
  recruiterProfilePage,
}) => {
  await profileFacade.completeRecruiterUntil(RECRUITER_DATA, "contacts");
  await recruiterProfilePage.assertUrl(RECRUITER_URLS.perfectCandidate);
  await recruiterProfilePage.assertPerfectCandidateDisplayed();
});
