import { test } from "../../../_fixtures/fixtures";

test('TC-HOME-NSU-010: "How it works" block is displayed', async ({
  homePage,
}) => {
  await homePage.open();
  await homePage.assertHowItWorks();
});
