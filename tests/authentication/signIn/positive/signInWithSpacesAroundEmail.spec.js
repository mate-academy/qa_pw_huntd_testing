import { test } from "../../../_fixtures/fixtures";

test("TC-AUTH-029: Sign in with spaces before and after the email", async ({
  signInPage,
  registeredUser,
  chooseProfilePage,
}) => {
  await signInPage.open();
  await signInPage.emailField.fill(`  ${registeredUser.email}  `);
  await signInPage.passwordField.fill(registeredUser.password);
  await signInPage.clickSubmit();
  await chooseProfilePage.assertOpened();
  await chooseProfilePage.assertTitleVisible();
  await chooseProfilePage.assertProfileOptionsVisible();
});
