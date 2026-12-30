import { test } from "../../../_fixtures/fixtures";

test('TC-HOME-NSU-013: Open job description on clicking "Apply" button', async ({
  homePage,
  jobsPage,
}) => {
  await homePage.open();
  const title = await homePage.clickFirstHotJobApply();

  await jobsPage.assertUrlMatches(/\/jobs#\d+$/);
  await jobsPage.assertJobExpanded(title);
});
