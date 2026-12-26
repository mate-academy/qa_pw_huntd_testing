import { test } from "../../../_fixtures/fixtures";

test('TC-CHOOSE-SU-008: Close "Question / feedback" modal with the close icon', async ({
  signedInUser,
  chooseProfilePage,
}) => {
  await chooseProfilePage.open();
  await chooseProfilePage.clickHelp();
  await chooseProfilePage.feedback.clickClose();
  await chooseProfilePage.feedback.assertClosed();
  await chooseProfilePage.assertOpened();
});
