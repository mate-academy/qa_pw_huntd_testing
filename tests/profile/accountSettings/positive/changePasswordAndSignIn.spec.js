import { faker } from "@faker-js/faker";
import { test } from "../../../_fixtures/fixtures";

test("TC-SET-SU-004: Change password and sign in with the new password", async ({
  signedInCandidate,
  settingsPage,
  signInPage,
  chooseProfilePage,
}) => {
  const newPassword = faker.internet.password({ length: 12 });

  await settingsPage.open();
  await settingsPage.clickTab("Change password");
  await settingsPage.clickChangePassword();
  await settingsPage.changePassword(signedInCandidate.password, newPassword);
  await settingsPage.assertPasswordChanged();

  await settingsPage.header.userMenu.clickProfile();
  await settingsPage.header.userMenu.clickSignOut();

  await signInPage.open();
  await signInPage.emailField.fill(signedInCandidate.email);
  await signInPage.passwordField.fill(newPassword);
  await signInPage.clickSubmit();

  await chooseProfilePage.assertOpened();
  await chooseProfilePage.assertTitleVisible();
  await chooseProfilePage.assertProfileOptionsVisible();
});
