import { test } from "../../../_fixtures/fixtures";

test('TC-CHAT-SU-002: Open "Archive" tab for user without chats', async ({
  signedInCandidate,
  chatsPage,
}) => {
  await chatsPage.open();
  await chatsPage.clickTab("Archive");
  await chatsPage.assertTabActive("Archive");
  await chatsPage.assertEmptyState();
});
