import { test } from "../../../_fixtures/fixtures";
import { PROTECTED_PAGES } from "../../../../src/ui/constants/accessControl";

for (const { id, name, path } of PROTECTED_PAGES) {
  test(`${id}: Open ${name} page when not signed in`, async ({
    page,
    signInPage,
  }) => {
    await page.goto(path, { waitUntil: "domcontentloaded" });
    await signInPage.assertRedirectedFrom(path);
    await signInPage.assertTitleVisible();
    await signInPage.assertSubtitleVisible();
  });
}
