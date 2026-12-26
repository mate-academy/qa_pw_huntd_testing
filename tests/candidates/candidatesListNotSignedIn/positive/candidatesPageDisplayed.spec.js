import { test } from "../../../_fixtures/fixtures";

test("TC-CAND-NSU-001: Candidates page is displayed", async ({
  candidatesPage,
}) => {
  await candidatesPage.open();
  await candidatesPage.assertTitleVisible();
  await candidatesPage.assertFiltersVisible();
  await candidatesPage.assertCounterVisible();
});
