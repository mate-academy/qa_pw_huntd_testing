import { test } from "../../../_fixtures/fixtures";
import { DeveloperPage } from "../../../../src/ui/pages/DeveloperPage";

test("TC-DEV-NSU-001: Hire developer page is displayed", async ({ page }) => {
  const developerPage = new DeveloperPage(page, "solidity");

  await developerPage.open();
  await developerPage.assertPageDisplayed("Solidity");
});
