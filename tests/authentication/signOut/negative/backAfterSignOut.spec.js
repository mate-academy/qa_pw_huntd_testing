import { test } from "../../../_fixtures/fixtures";

test(`TC-AUTH-SOUT-002: Back button after sign out doesn't show the signed in page`, async ({
  signedInUser,
  chatsPage,
  signInPage,
}) => {
  await chatsPage.open();
  await chatsPage.header.assertSignedIn();
  await chatsPage.header.userMenu.clickProfile();
  await chatsPage.header.userMenu.clickSignOut();
  await signInPage.assertOpened();

  await signInPage.goBack();
  await signInPage.assertRedirectedFrom("/chats");
  await signInPage.assertTitleVisible();
});
