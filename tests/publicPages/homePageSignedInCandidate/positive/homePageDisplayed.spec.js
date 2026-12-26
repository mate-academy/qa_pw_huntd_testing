import { test } from "../../../_fixtures/fixtures";

test("TC-HOME-SU-001: Home page is displayed for signed in user", async ({
  signedInCandidate,
  homePage,
}) => {
  await homePage.open();
  await homePage.assertSignedInElementsVisible();
});
