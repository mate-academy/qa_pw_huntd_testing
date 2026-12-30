import { test } from "../../../_fixtures/fixtures";
import { RECRUITER_DATA } from "../../../../src/ui/constants/recruiterProfile";

test("TC-RPROF-SU-006: Matching engineers counter is displayed after selecting a role", async ({
  signedInRecruiter,
  profileFacade,
  recruiterProfilePage,
}) => {
  await profileFacade.completeRecruiterUntil(RECRUITER_DATA, "contacts");
  await recruiterProfilePage.selectRole(RECRUITER_DATA.searchRole);
  await recruiterProfilePage.filters.assertChip(RECRUITER_DATA.searchRole);
  await recruiterProfilePage.assertMatchingCounter(true);
  await recruiterProfilePage.assertNextActive(true);
});
