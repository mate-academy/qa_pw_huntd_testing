import { test } from "../../../_fixtures/fixtures";

test("TC-SET-SU-002: Social profiles page is displayed", async ({
  signedInCandidate,
  settingsPage,
}) => {
  await settingsPage.open();
  await settingsPage.assertSocialProfilesDisplayed();
});
