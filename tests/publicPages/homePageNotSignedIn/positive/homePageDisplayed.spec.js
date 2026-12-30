import { test } from "../../../_fixtures/fixtures";

test("TC-HOME-NSU-001: Home page is displayed", async ({ homePage }) => {
  await homePage.open();
  await homePage.header.assertSignedOut();
  await homePage.assertHeroVisible();
  await homePage.assertGetStartedVisible();
  await homePage.assertHomeSectionsVisible();
  await homePage.footer.assertDisplayed();
});
