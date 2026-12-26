import { faker } from "@faker-js/faker";
import { test } from "../../../_fixtures/fixtures";
import { CHANGE_PASSWORD_ERRORS } from "../../../../src/ui/constants/settings";

test('TC-SET-SU-008: Change password with empty "Repeat new password"', async ({
  signedInCandidate,
  settingsPage,
}) => {
  const newPassword = faker.internet.password({ length: 12 });

  await settingsPage.open();
  await settingsPage.clickTab("Change password");
  await settingsPage.clickChangePassword();
  await settingsPage.changePassword(
    signedInCandidate.password,
    newPassword,
    "",
  );
  await settingsPage.assertErrorDisplayed(
    CHANGE_PASSWORD_ERRORS.REPEAT_PASSWORD,
  );
});
