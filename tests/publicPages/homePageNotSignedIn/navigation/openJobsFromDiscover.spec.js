import { test } from "../../../_fixtures/fixtures";

test('TC-HOME-NSU-014: Open "Jobs" page from the "Discover" button', async ({
  homePage,
  jobsPage,
}) => {
  await homePage.open();
  await homePage.clickDiscover();
  await jobsPage.assertOpened();
  await jobsPage.assertTitleVisible();
});
