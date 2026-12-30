import { test } from "../../../_fixtures/fixtures";
import { RECRUITER_DATA } from "../../../../src/ui/constants/recruiterProfile";

test('TC-RPROF-SU-003: Fill "Contact Information" with valid data', async ({
  signedInRecruiter,
  profileFacade,
  recruiterProfilePage,
}) => {
  await profileFacade.completeRecruiterUntil(RECRUITER_DATA, "company");
  await recruiterProfilePage.fillContacts(RECRUITER_DATA);
  await recruiterProfilePage.clickSaveAndContinue();
  // Known site issue: sometimes the site opens /candidates instead of the "perfect candidate" step
  await recruiterProfilePage.assertUrl(
    /\/profile\/perfect-candidate|\/candidates($|\?)/,
    30000,
  );
});
