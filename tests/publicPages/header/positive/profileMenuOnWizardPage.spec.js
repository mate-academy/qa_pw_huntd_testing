import { test } from "../../../_fixtures/fixtures";

test("TC-HEAD-009: Profile menu on the profile wizard page", async ({
  signedInCandidate,
  candidateProfilePage,
}) => {
  await candidateProfilePage.open();
  await candidateProfilePage.header.assertWizardElementsOnly();
  await candidateProfilePage.header.userMenu.clickProfile();
  await candidateProfilePage.header.userMenu.assertSignOutVisible();
  await candidateProfilePage.header.userMenu.assertOptionsHidden([
    "Edit profile",
    "Account settings",
  ]);
});
