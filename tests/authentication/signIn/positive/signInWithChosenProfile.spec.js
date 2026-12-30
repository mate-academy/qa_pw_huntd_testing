import { test } from "../../../_fixtures/fixtures";

test("TC-AUTH-031: Sign in with an account that already chose a profile", async ({
  signInPage,
  registeredCandidate,
  chooseProfilePage,
}) => {
  await signInPage.open();
  await signInPage.emailField.fill(registeredCandidate.email);
  await signInPage.passwordField.fill(registeredCandidate.password);
  await signInPage.clickSubmit();
  await chooseProfilePage.assertOpened();
  await chooseProfilePage.assertTitleVisible();
  await chooseProfilePage.assertProfileOptionsVisible();
});
