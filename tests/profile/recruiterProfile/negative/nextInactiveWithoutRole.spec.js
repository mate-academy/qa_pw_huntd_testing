import { test } from "../../../_fixtures/fixtures";
import {
  RECRUITER_DATA,
  RECRUITER_URLS,
} from "../../../../src/ui/constants/recruiterProfile";

test('TC-RPROF-SU-010: "Next" button is inactive when no role is selected', async ({
  signedInRecruiter,
  profileFacade,
  recruiterProfilePage,
}) => {
  await profileFacade.completeRecruiterUntil(RECRUITER_DATA, "contacts");
  await recruiterProfilePage.assertNextActive(false);
  await recruiterProfilePage.assertUrl(RECRUITER_URLS.perfectCandidate);
  await recruiterProfilePage.assertMatchingCounter(false);
});
