import { test } from "../../../_fixtures/fixtures";

test("TC-HOME-NSU-015: Reviews slider switches", async ({ homePage }) => {
  await homePage.open();

  const total = await homePage.reviewSlides.count();
  const start = await homePage.activeReviewIndex();

  await homePage.switchReview("next", (start + 1) % total);
  await homePage.switchReview("prev", start);
});
