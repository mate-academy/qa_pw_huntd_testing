import { test } from "../../../_fixtures/fixtures";
import { FIRST_ANSWER_START } from "../../../../src/ui/constants/pricing";

const QUESTION = "How does Huntd work?";

test("TC-PRICE-NSU-003: Expand and collapse FAQ question", async ({
  pricingPage,
}) => {
  await pricingPage.open();

  await pricingPage.clickQuestion(QUESTION);
  await pricingPage.assertAnswerShown(QUESTION, FIRST_ANSWER_START);

  await pricingPage.clickQuestion(QUESTION);
  await pricingPage.assertAnswerHidden(QUESTION, FIRST_ANSWER_START);
});
