import { test } from "../../../_fixtures/fixtures";

test(`TC-HEAD-001: Open "Candidates" page from the header`, async ({
  homePage,
  candidatesPage,
}) => {
  await homePage.open();
  await homePage.header.nav.clickCandidates();
  await candidatesPage.assertOpened();
  await candidatesPage.assertTitleVisible();
});
