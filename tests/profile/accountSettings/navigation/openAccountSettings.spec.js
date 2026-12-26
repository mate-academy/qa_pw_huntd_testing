import { test, expect } from "../../../_fixtures/fixtures";

test('TC-SET-SU-001: Open "Account settings" from the Profile menu', async ({
  page,
  signedInCandidate,
  jobsPage,
}) => {
  await jobsPage.open();
  await jobsPage.header.userMenu.clickProfile();
  await jobsPage.header.userMenu.clickOption("Account settings");
  await expect(page).toHaveURL(/\/settings\/social-profiles/);
});
