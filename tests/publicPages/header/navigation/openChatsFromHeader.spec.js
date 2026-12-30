import { test } from "../../../_fixtures/fixtures";

test('TC-HEAD-008: Open "Chats" page from the header', async ({
  signedInCandidate,
  jobsPage,
  chatsPage,
}) => {
  await jobsPage.open();
  await jobsPage.header.nav.clickChats();
  await chatsPage.assertOpened();
  await chatsPage.assertTabsVisible();
});
