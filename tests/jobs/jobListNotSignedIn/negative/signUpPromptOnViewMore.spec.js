import { test } from "../../../_fixtures/fixtures";
import { SIGN_UP_PROMPTS } from "../../../../src/ui/constants/signUpPrompts";

test('TC-JOBS-NSU-007: Sign up prompt is displayed on clicking "View more" button', async ({
  jobsPage,
}) => {
  await jobsPage.open();
  await jobsPage.clickViewMore();
  await jobsPage.signUpPrompt.assertDisplayed(SIGN_UP_PROMPTS.VIEW_MORE);
});
