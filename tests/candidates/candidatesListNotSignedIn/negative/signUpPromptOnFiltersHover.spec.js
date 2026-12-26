import { test } from "../../../_fixtures/fixtures";

test("TC-CAND-NSU-003: Sign up prompt is displayed on hovering the filters panel", async ({
  candidatesPage,
}) => {
  await candidatesPage.open();
  await candidatesPage.assertSignUpPromptHidden();
  await candidatesPage.hoverFilters();
  await candidatesPage.assertSignUpPromptShown();
});
