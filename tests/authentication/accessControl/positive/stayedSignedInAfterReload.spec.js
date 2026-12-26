import { test, expect } from "../../../_fixtures/fixtures";

test("TC-ACC-SU-003: User stays signed in after page reload", async ({
  page,
  signedInCandidate,
  jobsPage,
  chatsPage,
}) => {
  await jobsPage.open();
  await page.reload({ waitUntil: "domcontentloaded" });

  await jobsPage.header.assertSignedIn();
  await expect(jobsPage.header.nav.candidatesLink).toBeVisible();
  await expect(jobsPage.header.nav.jobsLink).toBeVisible();
  await expect(jobsPage.header.nav.chatsLink).toBeVisible();

  await chatsPage.open();
  await chatsPage.assertOpened();
});
