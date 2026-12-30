import { test } from "../../../_fixtures/fixtures";
import {
  RECRUITER_DATA,
  RECRUITER_URLS,
} from "../../../../src/ui/constants/recruiterProfile";

test('TC-RPROF-SU-002: "Contact Information" page is displayed', async ({
  signedInRecruiter,
  profileFacade,
  recruiterProfilePage,
}) => {
  await profileFacade.completeRecruiterUntil(RECRUITER_DATA, "company");
  await recruiterProfilePage.assertUrl(RECRUITER_URLS.contacts);
  await recruiterProfilePage.assertContactsDisplayed();
});
