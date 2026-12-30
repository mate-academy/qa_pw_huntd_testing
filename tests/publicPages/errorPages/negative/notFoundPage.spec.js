import { test } from "../../../_fixtures/fixtures";
import { NotFoundPage } from "../../../../src/ui/pages/NotFoundPage";

test("TC-ERR-NSU-001: 404 page is displayed for not existing URL", async ({
  page,
}) => {
  const notFoundPage = new NotFoundPage(page);

  const status = await notFoundPage.openAndGetStatus();

  await notFoundPage.assertStatus(status, 404);
  await notFoundPage.assertTitleVisible();
  await notFoundPage.assertMessageVisible();
  await notFoundPage.footer.assertVisible();
});
