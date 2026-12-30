import { test } from "../../../_fixtures/fixtures";

test('TC-HOME-NSU-011: "$1k bonus" block is displayed', async ({
  homePage,
}) => {
  await homePage.open();
  await homePage.assertBonusBlock();
});
