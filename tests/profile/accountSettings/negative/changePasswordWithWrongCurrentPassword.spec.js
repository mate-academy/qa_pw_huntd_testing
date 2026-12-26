import { faker } from "@faker-js/faker";
import { test } from "../../../_fixtures/fixtures";
import { CHANGE_PASSWORD_ERRORS } from "../../../../src/ui/constants/settings";

test("TC-SET-SU-006: Change password with wrong current password", async ({
  signedInCandidate,
  settingsPage,
  signInPage,
  chooseProfilePage,
}) => {
  const newPassword = faker.internet.password({ length: 12 });
  const wrongPassword = faker.internet.password({ length: 12 });

  await settingsPage.open();
  await settingsPage.clickTab("Change password");
  await settingsPage.clickChangePassword();
  await settingsPage.changePassword(wrongPassword, newPassword);
  await settingsPage.assertErrorDisplayed(
    CHANGE_PASSWORD_ERRORS.WRONG_CREDENTIALS,
  );

  // the password is not changed: the old one still works
  await settingsPage.header.userMenu.clickProfile();
  await settingsPage.header.userMenu.clickSignOut();
  await signInPage.open();
  await signInPage.emailField.fill(signedInCandidate.email);
  await signInPage.passwordField.fill(signedInCandidate.password);
  await signInPage.clickSubmit();
  await chooseProfilePage.assertOpened();
  await chooseProfilePage.assertProfileOptionsVisible();
});
