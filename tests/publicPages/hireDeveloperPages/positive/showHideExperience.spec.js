import { test } from "../../../_fixtures/fixtures";
import { DeveloperPage } from "../../../../src/ui/pages/DeveloperPage";

test("TC-DEV-NSU-003: Show and hide candidate experience", async ({ page }) => {
  const developerPage = new DeveloperPage(page, "solidity");

  await developerPage.open();
  await developerPage.clickShowExperience();
  await developerPage.assertExperienceShown();

  await developerPage.clickHideExperience();
  await developerPage.assertExperienceHidden();
});
