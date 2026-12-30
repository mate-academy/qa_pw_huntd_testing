import { test } from "../../../_fixtures/fixtures";

test(`TC-HEAD-004: Open "Sign up" page from the header`, async ({
  homePage,
  signUpPage,
}) => {
  await homePage.open();
  await homePage.header.guestActions.clickSignUp();
  await signUpPage.assertOpened();
  await signUpPage.assertTitleVisible();
});
