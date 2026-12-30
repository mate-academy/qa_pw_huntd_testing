import { test } from "../../../_fixtures/fixtures";
import { UserBuilder } from "../../../../src/common/testData/builders/UserBuilder";
import { WRONG_CREDENTIALS } from "../../../../src/ui/constants/authErrorMessages";

test.describe("Sign in negative", () => {
  test("TC-AUTH-017: Sign in with wrong password", async ({
    signInPage,
    registeredUser,
  }) => {
    const wrongPassword = new UserBuilder().build().password;

    await signInPage.open();
    await signInPage.emailField.fill(registeredUser.email);
    await signInPage.passwordField.fill(wrongPassword);
    await signInPage.clickSubmit();
    await signInPage.emailField.assertErrorText(WRONG_CREDENTIALS);
    await signInPage.passwordField.assertNoError();
    await signInPage.assertOpened();
  });
});
