import { test } from "../../../_fixtures/fixtures";

test("TC-HOME-NSU-002: Header elements are displayed", async ({ homePage }) => {
  await homePage.open();
  await homePage.header.assertGuestElementsVisible();
  await homePage.header.assertSwitchActive("For engineers");
});
