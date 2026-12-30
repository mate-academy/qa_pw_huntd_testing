import { test } from "../../../_fixtures/fixtures";
import { SIGN_UP_PROMPTS } from "../../../../src/ui/constants/signUpPrompts";

test('TC-JOBS-NSU-015: Open "Sign up" page from the "Let\'s create a profile" modal on the Jobs page', async ({
  jobsPage,
  signUpPage,
}) => {
  await jobsPage.open();
  await jobsPage.clickFirstJobApply();
  await jobsPage.signUpPrompt.clickAction(SIGN_UP_PROMPTS.APPLY.action);
  await signUpPage.assertOpened();
  await signUpPage.assertTitleVisible();
  await signUpPage.assertSubtitleVisible();
});
