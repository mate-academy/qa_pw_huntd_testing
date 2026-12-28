import { test } from "../../../_fixtures/fixtures";
import {
  RECRUITER_DATA,
  RECRUITER_URLS,
  RECRUITER_ERRORS,
} from "../../../../src/ui/constants/recruiterProfile";

test('TC-RPROF-SU-009: Save "Contact Information" with empty "First name" and "Last name" fields', async ({
  signedInRecruiter,
  profileFacade,
  recruiterProfilePage,
}) => {
  await profileFacade.completeRecruiterUntil(RECRUITER_DATA, "company");
  await recruiterProfilePage.clickSaveAndContinue();
  await recruiterProfilePage.assertUrl(RECRUITER_URLS.contacts);
  await recruiterProfilePage.assertErrors([
    RECRUITER_ERRORS.FIRST_NAME_REQUIRED,
    RECRUITER_ERRORS.LAST_NAME_REQUIRED,
  ]);
});
