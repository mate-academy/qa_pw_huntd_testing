import { test } from "../../../_fixtures/fixtures";

test('TC-ACC-SU-001: Open "Sign in" page when signed in', async ({
  signedInCandidate,
  signInPage,
  chooseProfilePage,
}) => {
  await signInPage.open();
  await chooseProfilePage.assertOpened();
  await chooseProfilePage.assertTitleVisible();
  await chooseProfilePage.assertProfileOptionsVisible();
});
