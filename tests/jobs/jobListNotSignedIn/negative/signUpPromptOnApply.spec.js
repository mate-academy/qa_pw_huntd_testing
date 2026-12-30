import { test } from "../../../_fixtures/fixtures";
import { SIGN_UP_PROMPTS } from "../../../../src/ui/constants/signUpPrompts";

test('TC-JOBS-NSU-008: Sign up prompt is displayed on clicking "1-Click apply" button', async ({
  jobsPage,
}) => {
  await jobsPage.open();
  await jobsPage.clickFirstJobApply();
  await jobsPage.signUpPrompt.assertDisplayed(SIGN_UP_PROMPTS.APPLY);
});
