import { test } from "../../../_fixtures/fixtures";
import {
  RECRUITER_DATA,
  RECRUITER_URLS,
} from "../../../../src/ui/constants/recruiterProfile";

test('TC-RPROF-SU-001: Fill "Company details" step with valid data', async ({
  signedInRecruiter,
  recruiterProfilePage,
}) => {
  await recruiterProfilePage.open();
  await recruiterProfilePage.assertFirstStepDisplayed();

  await recruiterProfilePage.fillCompanyDetails(RECRUITER_DATA);
  await recruiterProfilePage.clickSaveAndContinue(RECRUITER_URLS.contacts);
  await recruiterProfilePage.assertUrl(RECRUITER_URLS.contacts);
});
