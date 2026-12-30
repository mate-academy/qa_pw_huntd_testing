import { test } from "../../../_fixtures/fixtures";

test('TC-HOME-NSU-012: "Your unicorn is waiting" jobs are displayed', async ({
  homePage,
}) => {
  await homePage.open();
  await homePage.assertHotJobsIntro();
  await homePage.assertHotJobsCount(4);

  for (let i = 0; i < 4; i++) {
    await homePage.assertHotJobLogo(i);
    await homePage.assertHotJobTitle(i);
    await homePage.assertHotJobSalary(i);
    await homePage.assertHotJobApplyButton(i);
  }
});
