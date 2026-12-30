import { test } from "../../../_fixtures/fixtures";

test('TC-CAND-NSU-007: Open "Sign up" page from the "View more candidates" button', async ({
  candidatesPage,
  signUpPage,
}) => {
  await candidatesPage.open();
  await candidatesPage.clickViewMore();
  await signUpPage.assertOpened();
  await signUpPage.assertTitleVisible();
  await signUpPage.assertSubtitleVisible();
});
