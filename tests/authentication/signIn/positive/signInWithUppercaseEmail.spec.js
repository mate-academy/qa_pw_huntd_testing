import { test } from "../../../_fixtures/fixtures";

test("TC-AUTH-028: Sign in with email in uppercase", async ({
  signInPage,
  registeredUser,
  chooseProfilePage,
}) => {
  await signInPage.open();
  await signInPage.emailField.fill(registeredUser.email.toUpperCase());
  await signInPage.passwordField.fill(registeredUser.password);
  await signInPage.clickSubmit();
  await chooseProfilePage.assertOpened();
  await chooseProfilePage.assertTitleVisible();
  await chooseProfilePage.assertProfileOptionsVisible();
});
