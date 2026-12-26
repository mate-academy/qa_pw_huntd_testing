import { test, expect } from "../../../_fixtures/fixtures";

test('TC-HOME-NSU-013: Open job description on clicking "Apply" button', async ({
  page,
  homePage,
  jobsPage,
}) => {
  await homePage.open();
  const title = await homePage.clickFirstHotJobApply();

  await expect(page).toHaveURL(/\/jobs#\d+$/);
  await jobsPage.assertJobExpanded(title);
});
