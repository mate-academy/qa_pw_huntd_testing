import { test } from "../../../_fixtures/fixtures";

test(`TC-AUTH-SOUT-001: Sign out from the profile menu`, async ({
  signedInUser,
  homePage,
  signInPage,
}) => {
  await homePage.open();
  await homePage.header.assertSignedIn();
  await homePage.header.userMenu.clickProfile();
  await homePage.header.userMenu.assertSignOutVisible();
  await homePage.header.userMenu.clickSignOut();
  await signInPage.assertOpened();
  await signInPage.assertTitleVisible();
  await signInPage.assertSubtitleVisible();
  await signInPage.header.assertSignedOut();
});
