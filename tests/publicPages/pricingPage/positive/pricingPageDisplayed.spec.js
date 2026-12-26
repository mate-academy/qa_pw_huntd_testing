import { test } from "../../../_fixtures/fixtures";

test("TC-PRICE-NSU-001: Pricing page is displayed", async ({ pricingPage }) => {
  await pricingPage.open();
  await pricingPage.assertPricingDisplayed();
});
