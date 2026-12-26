import { test, expect } from "../../../_fixtures/fixtures";

test("TC-CAND-NSU-002: Candidates list is not displayed for not signed in user", async ({
  page,
  candidatesPage,
}) => {
  await candidatesPage.open();
  await candidatesPage.assertCounterVisible();
  await expect(page.locator('[class*="CandidateProfileCard"]')).toHaveCount(0);
});
