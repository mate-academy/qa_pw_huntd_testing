import { test } from "../../../_fixtures/fixtures";

test(`TC-AUTH-SOUT-003: Open protected page after sign out`, async ({
  signedInUser,
  jobsPage,
  chatsPage,
  signInPage,
}) => {
  await jobsPage.open();
  await jobsPage.header.assertSignedIn();
  await jobsPage.header.userMenu.clickProfile();
  await jobsPage.header.userMenu.clickSignOut();
  await signInPage.assertOpened();

  await chatsPage.open();
  await signInPage.assertRedirectedFrom("/chats");
  await signInPage.header.assertSignedOut();
});
