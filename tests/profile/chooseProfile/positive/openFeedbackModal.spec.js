import { test } from "../../../_fixtures/fixtures";

test('TC-CHOOSE-SU-005: Open "Question / feedback" modal from the "?" button', async ({
  signedInUser,
  chooseProfilePage,
}) => {
  await chooseProfilePage.open();
  await chooseProfilePage.clickHelp();
  await chooseProfilePage.feedback.assertDisplayed();
});
