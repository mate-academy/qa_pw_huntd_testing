import { test } from "../../../_fixtures/fixtures";

test("TC-HEAD-007: Header elements are displayed for signed in user", async ({
  signedInCandidate,
  jobsPage,
}) => {
  await jobsPage.open();
  await jobsPage.header.assertLogoVisible();
  await jobsPage.header.assertNavLinksVisible();
  await jobsPage.header.assertChatsLinkVisible();
  await jobsPage.header.assertProfileButtonVisible();
  await jobsPage.header.assertGuestActionsHidden();
});
