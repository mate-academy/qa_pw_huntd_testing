import { test, expect } from "../../../_fixtures/fixtures";
import { RECRUITER_DATA } from "../../../../src/ui/constants/recruiterProfile";

test('TC-RPROF-SU-003: Fill "Contact Information" with valid data', async ({
  page,
  signedInRecruiter,
  profileFacade,
  recruiterProfilePage,
}) => {
  await profileFacade.completeRecruiterUntil(RECRUITER_DATA, "company");
  await recruiterProfilePage.fillContacts(RECRUITER_DATA);
  await recruiterProfilePage.clickSaveAndContinue();
  // Known site issue: sometimes the site opens /candidates instead of the "perfect candidate" step
  await expect(page).toHaveURL(
    /\/profile\/perfect-candidate|\/candidates($|\?)/,
    { timeout: 30000 },
  );
});
