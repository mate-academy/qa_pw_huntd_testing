import { test } from "../../../_fixtures/fixtures";
import { SIGN_UP_PROMPTS } from "../../../../src/ui/constants/signUpPrompts";

test(`TC-JOBS-NSU-014: Close "Let's create a profile" modal on the Jobs page`, async ({
  jobsPage,
}) => {
  await jobsPage.open();

  await jobsPage.clickFirstJobApply();
  await jobsPage.signUpPrompt.assertDisplayed(SIGN_UP_PROMPTS.APPLY);
  await jobsPage.signUpPrompt.clickClose();
  await jobsPage.signUpPrompt.assertClosed();

  await jobsPage.clickFirstJobApply();
  await jobsPage.signUpPrompt.assertDisplayed(SIGN_UP_PROMPTS.APPLY);
  await jobsPage.signUpPrompt.pressEscape();
  await jobsPage.signUpPrompt.assertClosed();

  await jobsPage.assertOpened();
});
