import { test } from "../../../_fixtures/fixtures";

test('TC-CHOOSE-SU-007: "Send" button is active after filling the "Question / feedback" field', async ({
  signedInUser,
  chooseProfilePage,
}) => {
  await chooseProfilePage.open();
  await chooseProfilePage.clickHelp();
  await chooseProfilePage.feedback.fill("Test question");
  await chooseProfilePage.feedback.assertSendEnabled();
});
