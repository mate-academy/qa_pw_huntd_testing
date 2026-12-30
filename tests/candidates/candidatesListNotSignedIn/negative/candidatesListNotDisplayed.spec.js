import { test } from "../../../_fixtures/fixtures";

test("TC-CAND-NSU-002: Candidates list is not displayed for not signed in user", async ({
  candidatesPage,
}) => {
  await candidatesPage.open();
  await candidatesPage.assertCounterVisible();
  await candidatesPage.assertNoCandidateCards();
});
