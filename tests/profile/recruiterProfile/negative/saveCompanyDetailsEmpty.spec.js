import { test } from "../../../_fixtures/fixtures";
import {
  RECRUITER_URLS,
  RECRUITER_ERRORS,
} from "../../../../src/ui/constants/recruiterProfile";

test('TC-RPROF-SU-008: Save "Company details" step with empty fields', async ({
  signedInRecruiter,
  recruiterProfilePage,
}) => {
  await recruiterProfilePage.open();
  await recruiterProfilePage.clickSaveAndContinue();
  await recruiterProfilePage.assertUrl(RECRUITER_URLS.company);
  await recruiterProfilePage.assertErrors([
    RECRUITER_ERRORS.ROLE_REQUIRED,
    RECRUITER_ERRORS.COMPANY_REQUIRED,
  ]);
});
