import { test } from "../../../_fixtures/fixtures";
import { UserBuilder } from "../../../../src/common/testData/builders/UserBuilder";
import { WRONG_CREDENTIALS } from "../../../../src/ui/constants/authErrorMessages";

test.describe("Sign in negative", () => {
  test("TC-AUTH-018: Sign in with wrong email", async ({
    signInPage,
    registeredUser,
  }) => {
    const wrongEmail = new UserBuilder().build().email;

    await signInPage.open();
    await signInPage.emailField.fill(wrongEmail);
    await signInPage.passwordField.fill(registeredUser.password);
    await signInPage.clickSubmit();
    await signInPage.emailField.assertErrorText(WRONG_CREDENTIALS);
    await signInPage.passwordField.assertNoError();
    await signInPage.assertOpened();
  });
});
