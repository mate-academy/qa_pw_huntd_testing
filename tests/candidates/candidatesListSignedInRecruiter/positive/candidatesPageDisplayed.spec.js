import { test } from "../../../_fixtures/fixtures";

test("TC-CAND-RSU-001: Candidates page is displayed for signed in recruiter", async ({
  signedInRecruiter,
  candidatesPage,
}) => {
  await candidatesPage.open();
  await candidatesPage.assertTitleVisible();
  await candidatesPage.assertFiltersVisible();
  await candidatesPage.filters.assertSalaryRange("$0 - $120000+");
  await candidatesPage.assertCounterVisible();
  await candidatesPage.assertSignUpPromptNotDisplayed();
});
