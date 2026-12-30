import { test } from "../../../_fixtures/fixtures";
import { JobListPage } from "../../../../src/ui/pages/jobs/JobListPage";
import {
  JOB_LIST_PAGES,
  SIGN_UP_PROMPTS,
} from "../../../../src/ui/constants/signUpPrompts";

for (const path of JOB_LIST_PAGES) {
  test(`TC-JOBS-NSU-016: Sign up prompt is displayed on clicking "1-Click apply" on "${path}"`, async ({
    page,
  }) => {
    const jobListPage = new JobListPage(page, path);

    await jobListPage.open();
    await jobListPage.jobList.clickFirstJobApply();
    await jobListPage.signUpPrompt.assertDisplayed(SIGN_UP_PROMPTS.APPLY);
  });
}
