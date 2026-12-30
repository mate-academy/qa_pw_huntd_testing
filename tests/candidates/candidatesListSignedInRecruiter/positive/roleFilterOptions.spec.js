import { test } from "../../../_fixtures/fixtures";
import { ROLE_OPTIONS } from "../../../../src/ui/constants/candidates";

test("TC-CAND-RSU-002: Role filter options are displayed", async ({
  signedInRecruiter,
  candidatesPage,
}) => {
  await candidatesPage.open();
  await candidatesPage.filters.openSelect("specializations");
  await candidatesPage.filters.assertOptionsDisplayed(ROLE_OPTIONS);
});
