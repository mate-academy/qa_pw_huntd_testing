import { test } from "../../../_fixtures/fixtures";

test('TC-SET-SU-003: Open "Change password" tab', async ({
  signedInCandidate,
  settingsPage,
}) => {
  await settingsPage.open();
  await settingsPage.clickTab("Change password");
  await settingsPage.assertChangePasswordDisplayed();
});
