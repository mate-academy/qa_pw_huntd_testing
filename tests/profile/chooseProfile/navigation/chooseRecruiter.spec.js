import { test } from "../../../_fixtures/fixtures";

test('TC-CHOOSE-SU-003: Choose "Recruiter" profile', async ({
  signedInUser,
  chooseProfilePage,
  recruiterProfilePage,
}) => {
  await chooseProfilePage.open();
  await chooseProfilePage.chooseRecruiter();
  await recruiterProfilePage.assertOpened();
  await recruiterProfilePage.assertFirstStepDisplayed();
});
