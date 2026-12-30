import { test } from "../../../_fixtures/fixtures";

test("TC-HEAD-010: Profile menu is displayed for signed in user", async ({
  signedInCandidate,
  jobsPage,
}) => {
  await jobsPage.open();
  await jobsPage.header.userMenu.clickProfile();
  await jobsPage.header.userMenu.assertOptionsVisible([
    "Edit profile",
    "Account settings",
    "Sign out",
  ]);
});
