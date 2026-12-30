import { test } from "../../../_fixtures/fixtures";
import { ENGLISH_OPTIONS } from "../../../../src/ui/constants/candidates";

test("TC-CAND-RSU-009: English level filter options are displayed", async ({
  signedInRecruiter,
  candidatesPage,
}) => {
  await candidatesPage.open();
  await candidatesPage.filters.openSelect("english-levels");
  await candidatesPage.filters.assertOptionsDisplayed(ENGLISH_OPTIONS);
});
