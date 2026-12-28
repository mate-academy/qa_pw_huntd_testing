import { test } from "../../../_fixtures/fixtures";
import {
  RECRUITER_DATA,
  RECRUITER_URLS,
} from "../../../../src/ui/constants/recruiterProfile";

test('TC-RPROF-SU-003: Fill "Contact Information" with valid data', async ({
  signedInRecruiter,
  profileFacade,
  recruiterProfilePage,
}) => {
  await profileFacade.completeRecruiterUntil(RECRUITER_DATA, "company");
  await recruiterProfilePage.fillContacts(RECRUITER_DATA);
  await recruiterProfilePage.clickSaveAndContinue(
    RECRUITER_URLS.perfectCandidate,
  );
  await recruiterProfilePage.assertUrl(RECRUITER_URLS.perfectCandidate);
});
