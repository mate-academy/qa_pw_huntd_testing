import { test } from "../../../_fixtures/fixtures";
import { UserBuilder } from "../../../../src/common/testData/builders/UserBuilder";

test("TC-JOBS-NSU-011: Subscribe to jobs with valid data", async ({
  jobsPage,
}) => {
  const user = new UserBuilder().build();

  await jobsPage.open();
  await jobsPage.subscribe.selectRole();
  await jobsPage.subscribe.selectExperience();
  await jobsPage.subscribe.moveSalarySlider();
  await jobsPage.subscribe.fillEmail(user.email);
  await jobsPage.subscribe.submit();
  await jobsPage.subscribe.assertSubscribed();
});
