import { test } from "../../../_fixtures/fixtures";

test("TC-SET-SU-005: Change password with empty fields", async ({
  signedInCandidate,
  settingsPage,
}) => {
  await settingsPage.open();
  await settingsPage.clickTab("Change password");
  await settingsPage.clickChangePassword();
  await settingsPage.clickSave();
  await settingsPage.assertRequiredErrors();
});
