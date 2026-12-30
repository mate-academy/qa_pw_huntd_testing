import { test } from "../../../_fixtures/fixtures";
import { JobCategoryPage } from "../../../../src/ui/pages/jobs/JobCategoryPage";
import { JOB_CATEGORIES } from "../../../../src/ui/constants/jobCategories";

for (const category of JOB_CATEGORIES) {
  test(`TC-JOBS-NSU-006: Open "${category}" category page from the Jobs page`, async ({
    page,
    jobsPage,
  }) => {
    const categoryPage = new JobCategoryPage(page, category);

    await jobsPage.open();
    await jobsPage.clickCategory(category);
    await categoryPage.assertOpened();
    await categoryPage.assertTitleVisible();
    await categoryPage.assertButtonsVisible();
  });
}
