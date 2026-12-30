import { SignInPage } from "../../../../src/ui/pages/auth/SignInPage";
import { ChooseProfilePage } from "../../../../src/ui/pages/profile/ChooseProfilePage";
import { UserBuilder } from "../../../../src/common/testData/builders/UserBuilder";
import { test } from "../../../_fixtures/fixtures";

test(`TC-AUTH-014: Sign up with spaces before and after the email`, async ({
  signUpPage,
  chooseProfilePage,
  browser,
  baseURL,
}) => {
  const user = new UserBuilder().build();
  const userWithSpaces = { ...user, email: `  ${user.email}  ` };

  await signUpPage.open();
  await signUpPage.signUp(userWithSpaces);
  await chooseProfilePage.assertOpened();
  await chooseProfilePage.assertTitleVisible();

  const context = await browser.newContext({ baseURL });
  const page = await context.newPage();
  const signInPage = new SignInPage(page);
  await signInPage.open();
  await signInPage.emailField.fill(user.email);
  await signInPage.passwordField.fill(user.password);
  await signInPage.clickSubmit();
  await new ChooseProfilePage(page).assertOpened();
  await context.close();
});
