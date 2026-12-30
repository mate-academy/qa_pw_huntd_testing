import { test } from "../../../_fixtures/fixtures";

test('TC-CAND-NSU-006: Open "Sign up" page from the header on the "Candidates" page', async ({
  candidatesPage,
  signUpPage,
}) => {
  await candidatesPage.open();
  await candidatesPage.clickHeaderSignUp();
  await signUpPage.assertOpened();
  await signUpPage.assertTitleVisible();
  await signUpPage.assertSubtitleVisible();
});
