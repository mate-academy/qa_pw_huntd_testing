import { test } from "../../../_fixtures/fixtures";

test("TC-SAL-NSU-001: Salary page is displayed", async ({ salariesPage }) => {
  await salariesPage.open();
  await salariesPage.assertTitleVisible();
  await salariesPage.assertPageDisplayed();
  await salariesPage.assertSalaryValues();
});
