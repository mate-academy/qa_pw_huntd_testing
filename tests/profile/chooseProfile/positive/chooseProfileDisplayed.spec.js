import { test } from "../../../_fixtures/fixtures";

test("TC-CHOOSE-SU-001: Choose profile page is displayed", async ({
  signedInUser,
  chooseProfilePage,
}) => {
  await chooseProfilePage.open();
  await chooseProfilePage.assertPageDisplayed();
});
