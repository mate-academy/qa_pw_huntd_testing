import { faker } from "@faker-js/faker";
import { test } from "../../../_fixtures/fixtures";
import { CHANGE_PASSWORD_ERRORS } from "../../../../src/ui/constants/settings";

test('TC-SET-SU-007: Change password when "Repeat new password" is different', async ({
  signedInCandidate,
  settingsPage,
}) => {
  const newPassword = faker.internet.password({ length: 12 });
  const otherPassword = faker.internet.password({ length: 12 });

  await settingsPage.open();
  await settingsPage.clickTab("Change password");
  await settingsPage.clickChangePassword();
  await settingsPage.changePassword(
    signedInCandidate.password,
    newPassword,
    otherPassword,
  );
  await settingsPage.assertErrorDisplayed(
    CHANGE_PASSWORD_ERRORS.PASSWORDS_MISMATCH,
  );
});
