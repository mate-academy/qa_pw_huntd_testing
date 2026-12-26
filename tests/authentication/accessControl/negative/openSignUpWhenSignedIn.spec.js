import { test } from "../../../_fixtures/fixtures";

test('TC-ACC-SU-002: Open "Sign up" page when signed in', async ({
  signedInCandidate,
  signUpPage,
  chooseProfilePage,
}) => {
  await signUpPage.open();
  await chooseProfilePage.assertOpened();
  await chooseProfilePage.assertTitleVisible();
  await chooseProfilePage.assertProfileOptionsVisible();
});
