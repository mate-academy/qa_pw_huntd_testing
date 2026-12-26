import { test } from "../../../_fixtures/fixtures";

test('TC-PRICE-NSU-002: Open "Candidates" page from the "See engineers" button', async ({
  pricingPage,
  candidatesPage,
}) => {
  await pricingPage.open();
  await pricingPage.clickSeeEngineers();
  await candidatesPage.assertOpened();
  await candidatesPage.assertTitleVisible();
});
