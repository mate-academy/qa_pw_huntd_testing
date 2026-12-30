import { test } from "../../../_fixtures/fixtures";

test('TC-CHOOSE-SU-004: Open X (Twitter) page from the "Bonus" button', async ({
  page,
  signedInUser,
  chooseProfilePage,
}) => {
  await chooseProfilePage.open();

  const popupPromise = page
    .waitForEvent("popup", { timeout: 10_000 })
    .catch(() => null);
  await chooseProfilePage.clickBonus();
  const popup = await popupPromise;

  await chooseProfilePage.assertXPageOpened(popup ?? page);
});
