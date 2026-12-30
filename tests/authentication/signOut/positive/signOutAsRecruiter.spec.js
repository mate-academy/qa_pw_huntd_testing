import { test } from "../../../_fixtures/fixtures";

test(`TC-AUTH-SOUT-004: Sign out as recruiter`, async ({
  signedInRecruiter,
  candidatesPage,
  signInPage,
}) => {
  await candidatesPage.open();
  await candidatesPage.header.assertSignedIn();
  await candidatesPage.header.userMenu.clickProfile();
  await candidatesPage.header.userMenu.clickSignOut();
  await signInPage.assertOpened();
  await signInPage.assertTitleVisible();
  await signInPage.header.assertSignedOut();
});
