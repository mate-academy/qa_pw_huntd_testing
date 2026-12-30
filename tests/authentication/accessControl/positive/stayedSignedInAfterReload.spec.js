import { test } from "../../../_fixtures/fixtures";

test("TC-ACC-SU-003: User stays signed in after page reload", async ({
  page,
  signedInCandidate,
  jobsPage,
  chatsPage,
}) => {
  await jobsPage.open();
  await page.reload({ waitUntil: "domcontentloaded" });

  await jobsPage.header.assertSignedIn();
  await jobsPage.header.assertNavLinksVisible();
  await jobsPage.header.assertChatsLinkVisible();

  await chatsPage.open();
  await chatsPage.assertOpened();
});
