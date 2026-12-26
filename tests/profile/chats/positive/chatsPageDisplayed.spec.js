import { test } from "../../../_fixtures/fixtures";

test("TC-CHAT-SU-001: Chats page is displayed for user without chats", async ({
  signedInCandidate,
  chatsPage,
}) => {
  await chatsPage.open();
  await chatsPage.assertTabsVisible();
  await chatsPage.assertTabActive("All");
  await chatsPage.assertEmptyState();
  await chatsPage.assertAppBlock();
});
