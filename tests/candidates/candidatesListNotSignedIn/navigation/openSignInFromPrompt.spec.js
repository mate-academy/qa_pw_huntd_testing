import { test } from "../../../_fixtures/fixtures";

test('TC-CAND-NSU-005: Open "Sign in" page from the sign up prompt', async ({
  candidatesPage,
  signInPage,
}) => {
  await candidatesPage.open();
  await candidatesPage.hoverFilters();
  await candidatesPage.clickPromptSignIn();
  await signInPage.assertOpened();
  await signInPage.assertTitleVisible();
  await signInPage.assertSubtitleVisible();
});
