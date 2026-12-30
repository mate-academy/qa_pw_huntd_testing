import { test } from "../../../_fixtures/fixtures";

test.describe("Sign in positive", () => {
  test("TC-AUTH-016: Sign in with valid credentials", async ({
    signInPage,
    registeredUser,
    chooseProfilePage,
  }) => {
    await signInPage.open();
    await signInPage.emailField.fill(registeredUser.email);
    await signInPage.passwordField.fill(registeredUser.password);
    await signInPage.clickSubmit();
    await chooseProfilePage.assertOpened();
    await chooseProfilePage.assertTitleVisible();
    await chooseProfilePage.assertProfileOptionsVisible();
  });
});
