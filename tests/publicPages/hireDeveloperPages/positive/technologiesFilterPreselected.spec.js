import { test } from "../../../_fixtures/fixtures";
import { DeveloperPage } from "../../../../src/ui/pages/DeveloperPage";

test('TC-DEV-NSU-007: "Technologies" filter is preselected with the page specialty', async ({
  page,
}) => {
  const developerPage = new DeveloperPage(page, "solidity");

  await developerPage.open();
  await developerPage.assertFiltersAndSkill("Solidity");
});
