import { test, expect } from "../../../_fixtures/fixtures";

test("TC-ERR-NSU-001: 404 page is displayed for not existing URL", async ({
  page,
  homePage,
}) => {
  const response = await page.goto("/some-unknown-page-123", {
    waitUntil: "domcontentloaded",
  });

  expect(response.status()).toBe(404);
  await expect(
    page.getByRole("heading", { name: "404", level: 1 }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "This page could not be found." }),
  ).toBeVisible();
  await expect(homePage.footer.root).toBeVisible();
});
