import { test } from "../../../_fixtures/fixtures";
import { RECRUITER_DATA } from "../../../../src/ui/constants/recruiterProfile";
import { ROLE_OPTIONS } from "../../../../src/ui/constants/candidates";

test('TC-RPROF-SU-005: Roles options are displayed in the "Role" field', async ({
  signedInRecruiter,
  profileFacade,
  recruiterProfilePage,
}) => {
  await profileFacade.completeRecruiterUntil(RECRUITER_DATA, "contacts");
  await recruiterProfilePage.filters.openSelect("specializations");
  await recruiterProfilePage.filters.assertOptionsDisplayed(ROLE_OPTIONS);
});
