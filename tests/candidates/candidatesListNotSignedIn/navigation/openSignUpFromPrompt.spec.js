import { test } from "../../../_fixtures/fixtures";

test('TC-CAND-NSU-004: Open "Sign up" page from the sign up prompt', async ({
  candidatesPage,
  signUpPage,
}) => {
  await candidatesPage.open();
  await candidatesPage.hoverFilters();
  await candidatesPage.clickPromptSignUp();
  await signUpPage.assertOpened();
  await signUpPage.assertTitleVisible();
  await signUpPage.assertSubtitleVisible();
});
