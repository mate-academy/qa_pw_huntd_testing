import { test } from "../../../_fixtures/fixtures";

test('TC-SET-SU-001: Open "Account settings" from the Profile menu', async ({
  signedInCandidate,
  jobsPage,
  settingsPage,
}) => {
  await jobsPage.open();
  await jobsPage.header.userMenu.clickProfile();
  await jobsPage.header.userMenu.clickOption("Account settings");
  await settingsPage.assertUrlMatches(/\/settings\/social-profiles/);
});
