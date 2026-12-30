import { test } from "../../../_fixtures/fixtures";
import { EMPTY_EMAIL } from "../../../../src/ui/constants/authErrorMessages";

test('TC-JOBS-NSU-009: Subscribe to jobs with empty "Email" field', async ({
  jobsPage,
}) => {
  await jobsPage.open();
  await jobsPage.subscribe.submit();
  await jobsPage.subscribe.assertErrorVisible(EMPTY_EMAIL);
});
