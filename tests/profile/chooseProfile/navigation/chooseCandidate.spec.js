import { test } from "../../../_fixtures/fixtures";

test('TC-CHOOSE-SU-002: Choose "Candidate" profile', async ({
  signedInUser,
  chooseProfilePage,
  candidateProfilePage,
}) => {
  await chooseProfilePage.open();
  await chooseProfilePage.chooseCandidate();
  await candidateProfilePage.assertOpened();
  await candidateProfilePage.assertFirstStepDisplayed();
});
