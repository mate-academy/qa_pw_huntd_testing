import { test } from "../../../_fixtures/fixtures";

test('TC-HOME-NSU-012: "Your unicorn is waiting" jobs are displayed', async ({
  homePage,
}) => {
  await homePage.open();
  await homePage.assertHotJobs();
});
