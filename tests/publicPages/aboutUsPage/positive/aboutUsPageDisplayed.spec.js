import { test } from "../../../_fixtures/fixtures";
import { TEAM_MEMBERS_COUNT } from "../../../../src/ui/constants/publicPages";

test("TC-ABOUT-NSU-001: About us page is displayed", async ({
  aboutUsPage,
}) => {
  await aboutUsPage.open();
  await aboutUsPage.assertTitleVisible();
  await aboutUsPage.assertTeamMembers(TEAM_MEMBERS_COUNT);
});
