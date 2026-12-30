import { test } from "../../../_fixtures/fixtures";
import { RECRUITER_DATA } from "../../../../src/ui/constants/recruiterProfile";

test('TC-RPROF-SU-007: Open "Reach out to matching engineers" page with "Next" button', async ({
  signedInRecruiter,
  profileFacade,
  recruiterProfilePage,
}) => {
  await profileFacade.completeRecruiterUntil(RECRUITER_DATA, "contacts");
  await recruiterProfilePage.selectRole(RECRUITER_DATA.searchRole);
  await recruiterProfilePage.clickNext();
  await recruiterProfilePage.assertReachOutDisplayed();
});
