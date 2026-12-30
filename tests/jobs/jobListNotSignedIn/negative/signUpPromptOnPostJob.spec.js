import { test } from "../../../_fixtures/fixtures";
import { SIGN_UP_PROMPTS } from "../../../../src/ui/constants/signUpPrompts";

test('TC-JOBS-NSU-012: Sign up prompt is displayed on clicking "Add job manualy" option', async ({
  jobsPage,
}) => {
  await jobsPage.open();
  await jobsPage.clickPostJob();
  await jobsPage.clickAddJobManually();
  await jobsPage.signUpPrompt.assertDisplayed(SIGN_UP_PROMPTS.POST_JOB);
});

test('TC-JOBS-NSU-013: Sign up prompt is displayed on clicking "Import jobs from ATS" option', async ({
  jobsPage,
}) => {
  await jobsPage.open();
  await jobsPage.clickPostJob();
  await jobsPage.clickImportJobs();
  await jobsPage.signUpPrompt.assertDisplayed(SIGN_UP_PROMPTS.POST_JOB);
});
