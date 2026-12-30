import { test } from "../../../_fixtures/fixtures";
import { PRICING_BULLETS } from "../../../../src/ui/constants/pricing";

test("TC-PRICE-NSU-001: Pricing page is displayed", async ({ pricingPage }) => {
  await pricingPage.open();
  await pricingPage.assertTitleVisible();
  await pricingPage.assertTextVisible(/Success fee per hire/i);
  await pricingPage.assertTextVisible(/one monthly salary \(one-time fee\)/i);

  for (const bullet of PRICING_BULLETS) {
    await pricingPage.assertTextVisible(bullet);
  }

  await pricingPage.assertSeeEngineersLinkVisible();
  await pricingPage.assertFaqTitleVisible();
  await pricingPage.assertFaqQuestions();
});
