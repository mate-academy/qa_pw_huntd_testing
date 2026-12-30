import { test } from "../../../_fixtures/fixtures";
import { SalariesPage } from "../../../../src/ui/pages/SalariesPage";
import { JOB_CATEGORIES } from "../../../../src/ui/constants/jobCategories";

for (const category of JOB_CATEGORIES) {
  test(`TC-SAL-NSU-002: Salary page is displayed for ${category}`, async ({
    page,
  }) => {
    const salariesPage = new SalariesPage(page, category);
    await salariesPage.open();
    await salariesPage.assertPageDisplayed();
    await salariesPage.assertSalaryValues();
  });
}
