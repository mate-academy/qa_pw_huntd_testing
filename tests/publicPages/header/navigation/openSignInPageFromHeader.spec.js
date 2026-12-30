import { test } from "../../../_fixtures/fixtures";

test(`TC-HEAD-003: Open "Sign in" page from the header`, async ({
  homePage,
  signInPage,
}) => {
  await homePage.open();
  await homePage.header.guestActions.clickSignIn();
  await signInPage.assertOpened();
  await signInPage.assertTitleVisible();
});
