import { test } from "../../../_fixtures/fixtures";
import { UserBuilder } from "../../../../src/common/testData/builders/UserBuilder";
import { WRONG_EMAIL } from "../../../../src/ui/constants/authErrorMessages";

test('TC-JOBS-NSU-010: Subscribe to jobs without @ in the "Email" field', async ({
  jobsPage,
}) => {
  const user = new UserBuilder().withEmailWithoutAt().build();

  await jobsPage.open();
  await jobsPage.subscribe.fillEmail(user.email);
  await jobsPage.subscribe.submit();
  await jobsPage.subscribe.assertErrorVisible(WRONG_EMAIL);
});
