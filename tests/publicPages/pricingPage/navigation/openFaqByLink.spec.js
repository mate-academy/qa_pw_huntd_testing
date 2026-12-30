import { test } from "../../../_fixtures/fixtures";

test("TC-PRICE-NSU-004: Open FAQ section with the /pricing#faq link", async ({
  pricingPage,
}) => {
  await pricingPage.open("/pricing#faq");
  await pricingPage.assertFaqInViewport();
});
