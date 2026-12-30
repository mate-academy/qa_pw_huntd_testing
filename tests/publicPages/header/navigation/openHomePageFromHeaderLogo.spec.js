import { test } from "../../../_fixtures/fixtures";

test(`TC-HEAD-005: Open main page from the "Huntd" logo in the header`, async ({
  homePage,
  candidatesPage,
}) => {
  await candidatesPage.open();
  await candidatesPage.assertOpened();
  await candidatesPage.assertTitleVisible();
  await candidatesPage.header.clickLogo();
  await homePage.assertOpened();
});
