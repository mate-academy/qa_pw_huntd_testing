import { test, expect } from "../../../_fixtures/fixtures";

test('TC-CHOOSE-SU-006: "Send" button is inactive with empty "Question / feedback" field', async ({
  signedInUser,
  chooseProfilePage,
}) => {
  await chooseProfilePage.open();
  await chooseProfilePage.clickHelp();
  await expect(chooseProfilePage.feedback.sendButton).toBeDisabled();
});
